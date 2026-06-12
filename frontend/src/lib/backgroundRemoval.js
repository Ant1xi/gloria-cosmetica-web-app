import { canvasToBlob, loadImage } from './imageCrop'

/**
 * Quitar fondo "inteligente", todo en el navegador. Dos vías, un solo botón:
 *
 *  - VÍA BLANCA (packshots de catálogo): si el fondo es blanco casi uniforme,
 *    un flood-fill desde los bordes recorta SOLO el fondo conectado al borde.
 *    Nunca toca el interior del producto, así que una caja oscura queda 100%
 *    opaca (sin "fantasma"). Instantáneo, sin descargar nada.
 *  - VÍA IA (fondos reales: estantería, mano…): @imgly/background-removal con
 *    el modelo de máxima calidad. El alfa resultante se endurece con
 *    relleno-de-huecos para eliminar zonas semitransparentes interiores.
 *
 * La clave anti-fantasma es topológica: cualquier región de "fondo" que NO esté
 * conectada al borde de la imagen es interior del objeto -> se vuelve opaca.
 */

// Lado máximo del lienzo de trabajo: acota el coste del flood-fill / morfología.
// La exportación final reescala a 600x800, así que ~2000 px es de sobra.
const WORK_MAX = 2000

// Carga perezosa de la IA: el runtime ONNX (~decenas de MB) solo se descarga la
// primera vez que de verdad se usa la vía IA.
let removeBgFn = null
async function getRemover() {
  if (!removeBgFn) {
    const mod = await import('@imgly/background-removal')
    removeBgFn = mod.removeBackground
  }
  return removeBgFn
}

/** Dibuja la imagen en un canvas (reescalado a WORK_MAX) y lee sus píxeles. */
function aLienzo(img, maxSide = WORK_MAX) {
  const w0 = img.naturalWidth || img.width
  const h0 = img.naturalHeight || img.height
  const escala = Math.min(1, maxSide / Math.max(w0, h0))
  const w = Math.max(1, Math.round(w0 * escala))
  const h = Math.max(1, Math.round(h0 * escala))
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, w, h)
  let imageData
  try {
    // Puede lanzar SecurityError si el canvas está "tainted" (imagen de otro
    // origen sin CORS). En ese caso no podemos leer píxeles -> forzamos la IA.
    imageData = ctx.getImageData(0, 0, w, h)
  } catch {
    imageData = null
  }
  return { canvas, ctx, imageData, w, h }
}

function saturacion(r, g, b) {
  const mx = Math.max(r, g, b)
  if (mx === 0) return 0
  return (mx - Math.min(r, g, b)) / mx
}

/**
 * ¿El fondo es blanco casi uniforme? Muestrea una franja de borde por cada lado
 * y exige que al menos 3 de los 4 lados sean >=90% "casi-blanco" (los tres
 * canales altos y poco saturado, así un beige o un azul claro no cuela).
 */
export function esFondoBlanco(imageData, opts = {}) {
  const { grosor = 10, paso = 3, minPorLado = 0.9, ladosMin = 3, minCanal = 235, satMax = 0.1 } = opts
  const { data, width: w, height: h } = imageData

  const esBlanco = (p) => {
    const i = p * 4
    return Math.min(data[i], data[i + 1], data[i + 2]) >= minCanal &&
      saturacion(data[i], data[i + 1], data[i + 2]) <= satMax
  }

  const lado = (puntos) => {
    let total = 0
    let blancos = 0
    for (const p of puntos) {
      total++
      if (esBlanco(p)) blancos++
    }
    return total > 0 && blancos / total >= minPorLado
  }

  function* franja(esVertical, base) {
    if (esVertical) {
      // columnas izquierda/derecha: x fijo en una franja, y recorre la altura
      for (let dx = 0; dx < grosor; dx++) {
        const x = base === 0 ? dx : w - 1 - dx
        for (let y = 0; y < h; y += paso) yield y * w + x
      }
    } else {
      for (let dy = 0; dy < grosor; dy++) {
        const y = base === 0 ? dy : h - 1 - dy
        for (let x = 0; x < w; x += paso) yield y * w + x
      }
    }
  }

  let ok = 0
  if (lado(franja(false, 0))) ok++ // arriba
  if (lado(franja(false, 1))) ok++ // abajo
  if (lado(franja(true, 0))) ok++ // izquierda
  if (lado(franja(true, 1))) ok++ // derecha
  return ok >= ladosMin
}

/**
 * Marca, por flood-fill 4-conexo desde el borde, qué píxeles candidatos están
 * conectados al exterior. Pila iterativa con índices planos (Int32Array): nada
 * de recursión ni objetos {x,y} -> sin desbordar la pila ni generar basura.
 */
function alcanzablesDesdeBorde(candidato, w, h) {
  const N = w * h
  const reach = new Uint8Array(N)
  const stack = new Int32Array(N)
  let sp = 0
  const sembrar = (p) => {
    if (candidato[p] && !reach[p]) {
      reach[p] = 1
      stack[sp++] = p
    }
  }
  for (let x = 0; x < w; x++) {
    sembrar(x)
    sembrar((h - 1) * w + x)
  }
  for (let y = 0; y < h; y++) {
    sembrar(y * w)
    sembrar(y * w + w - 1)
  }
  while (sp > 0) {
    const p = stack[--sp]
    const x = p % w
    if (x > 0) sembrar(p - 1)
    if (x < w - 1) sembrar(p + 1)
    if (p >= w) sembrar(p - w)
    if (p < N - w) sembrar(p + w)
  }
  return reach
}

/**
 * Feather de 1 px sin halo: el alfa de un píxel-objeto se atenúa según cuántos
 * vecinos (8-conex) sean también objeto; los píxeles de fondo se quedan en 0
 * (nunca se les sube el alfa -> no aparece fleco blanco sobre fondo oscuro).
 */
function feather(data, dentro, w, h) {
  const N = w * h
  const alpha = new Uint8Array(N)
  for (let p = 0; p < N; p++) {
    if (!dentro[p]) continue
    const x = p % w
    const y = (p / w) | 0
    let total = 0
    let objeto = 0
    for (let dy = -1; dy <= 1; dy++) {
      const ny = y + dy
      if (ny < 0 || ny >= h) continue
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue
        const nx = x + dx
        if (nx < 0 || nx >= w) continue
        total++
        if (dentro[ny * w + nx]) objeto++
      }
    }
    alpha[p] = objeto >= total ? 255 : Math.round((255 * (objeto + 1)) / (total + 1))
  }
  for (let p = 0; p < N; p++) data[p * 4 + 3] = alpha[p]
}

/**
 * Recorta un fondo blanco por flood-fill desde los bordes. Modifica el alfa de
 * `imageData` in situ y devuelve estadísticas (fracción de área conservada como
 * objeto) para que el orquestador decida si el recorte es de fiar.
 */
export function recortarFondoBlanco(imageData, opts = {}) {
  const { tolerancia = 36, satMax = 0.12 } = opts
  const { data, width: w, height: h } = imageData
  const N = w * h

  // Blanco de referencia = media de los píxeles casi-blancos del borde (mejor
  // que el 255 fijo: tolera viñeteado o blanco "roto" del estudio).
  let sr = 0
  let sg = 0
  let sb = 0
  let n = 0
  const acum = (p) => {
    const i = p * 4
    if (Math.min(data[i], data[i + 1], data[i + 2]) >= 230) {
      sr += data[i]
      sg += data[i + 1]
      sb += data[i + 2]
      n++
    }
  }
  for (let x = 0; x < w; x++) {
    acum(x)
    acum((h - 1) * w + x)
  }
  for (let y = 0; y < h; y++) {
    acum(y * w)
    acum(y * w + w - 1)
  }
  const refR = n ? sr / n : 245
  const refG = n ? sg / n : 245
  const refB = n ? sb / n : 245

  // Candidato a fondo: parecido al blanco de referencia y poco saturado.
  const candidato = new Uint8Array(N)
  const tol2 = tolerancia * tolerancia
  for (let p = 0; p < N; p++) {
    const i = p * 4
    const dr = data[i] - refR
    const dg = data[i + 1] - refG
    const db = data[i + 2] - refB
    if (dr * dr + dg * dg + db * db <= tol2 && saturacion(data[i], data[i + 1], data[i + 2]) <= satMax) {
      candidato[p] = 1
    }
  }

  const reach = alcanzablesDesdeBorde(candidato, w, h)

  // Objeto = todo lo NO alcanzado desde el borde (incluye blancos interiores
  // encerrados, p. ej. una etiqueta blanca dentro de la caja).
  const dentro = new Uint8Array(N)
  let area = 0
  for (let p = 0; p < N; p++) {
    if (!reach[p]) {
      dentro[p] = 1
      area++
    }
  }
  feather(data, dentro, w, h)
  return { fraccionObjeto: area / N }
}

/**
 * Endurece el alfa de una segmentación (vía IA). El "fantasma" del interior de
 * objetos oscuros es topológico, no de umbral: se arregla con relleno-de-huecos
 * (toda zona de fondo NO conectada al borde -> opaca). El gradiente del usuario
 * (umbral bajo/alto) se conserva SOLO en la franja de borde real, como antialias.
 */
export function endurecerAlpha(imageData, opts = {}) {
  const { bajo = 0.3, alto = 0.7 } = opts
  const { data, width: w, height: h } = imageData
  const N = w * h

  // Candidato a fondo segun la IA (alfa < 0.5) y, de ahi, el fondo EXTERIOR.
  const fondo = new Uint8Array(N)
  for (let p = 0; p < N; p++) fondo[p] = data[p * 4 + 3] < 128 ? 1 : 0
  const reach = alcanzablesDesdeBorde(fondo, w, h)

  const rango = alto - bajo
  for (let p = 0; p < N; p++) {
    const i = p * 4
    if (fondo[p] && reach[p]) {
      data[i + 3] = 0 // fondo exterior
      continue
    }
    // Objeto (incluye huecos interiores rellenados). ¿Está en el borde real?
    const x = p % w
    let borde = false
    if (x > 0 && reach[p - 1]) borde = true
    else if (x < w - 1 && reach[p + 1]) borde = true
    else if (p >= w && reach[p - w]) borde = true
    else if (p < N - w && reach[p + w]) borde = true
    if (!borde) {
      data[i + 3] = 255 // interior -> 100% opaco (mata el fantasma)
      continue
    }
    const a = data[i + 3] / 255
    const t = a <= bajo ? 0 : a >= alto ? 1 : (a - bajo) / rango
    data[i + 3] = Math.round(t * 255)
  }
}

function fuenteAUrl(source) {
  if (typeof source === 'string') return { url: source, revocar: false }
  return { url: URL.createObjectURL(source), revocar: true }
}

/**
 * Orquesta las dos vías. Decide internamente; para el usuario es un solo botón.
 * Notifica el progreso por callbacks: `onPhase(fase)` y `onProgress(porcentaje)`.
 * Devuelve un Blob PNG con transparencia. Si algo falla, propaga el error para
 * que la UI mantenga la imagen original.
 *
 * @param {Blob|File|string} source  imagen a procesar (Blob nuevo o URL existente)
 */
export async function quitarFondoInteligente(source, { onPhase, onProgress } = {}) {
  onPhase?.('analizando')

  // Análisis para la vía blanca (necesita leer píxeles). Si no se puede (taint
  // por CORS, fallo de carga), `trabajo.imageData` queda null y vamos a la IA.
  let trabajo
  const { url, revocar } = fuenteAUrl(source)
  try {
    const img = await loadImage(url)
    trabajo = aLienzo(img)
  } catch {
    trabajo = null
  } finally {
    if (revocar) URL.revokeObjectURL(url)
  }

  if (trabajo?.imageData && esFondoBlanco(trabajo.imageData)) {
    onPhase?.('recortando')
    const { fraccionObjeto } = recortarFondoBlanco(trabajo.imageData)
    // Recorte de fiar: queda un objeto razonable (ni se comió todo ni casi nada).
    if (fraccionObjeto > 0.02 && fraccionObjeto < 0.98) {
      trabajo.ctx.putImageData(trabajo.imageData, 0, 0)
      return canvasToBlob(trabajo.canvas)
    }
    // Si el recorte es sospechoso, caemos a la IA.
  }

  // Vía IA (fondos reales).
  onPhase?.('cargando-ia')
  const remove = await getRemover()
  onPhase?.('procesando-ia')
  const blob = await remove(source, {
    model: 'isnet', // máxima calidad (la primera descarga es mayor)
    device: 'gpu', // WebGPU si está disponible; si no, cae a CPU/WASM
    proxyToWorker: true,
    output: { format: 'image/png' },
    progress: (_key, current, total) => {
      if (total > 0) onProgress?.(Math.round((current / total) * 100))
    },
  })

  // Post-proceso del alfa de la IA (relleno-de-huecos + borde suave).
  const img = await loadImage(URL.createObjectURL(blob))
  const lienzo = aLienzo(img)
  if (lienzo.imageData) {
    endurecerAlpha(lienzo.imageData)
    lienzo.ctx.putImageData(lienzo.imageData, 0, 0)
    return canvasToBlob(lienzo.canvas)
  }
  return blob // sin post-proceso (no debería ocurrir: blob es del mismo origen)
}
