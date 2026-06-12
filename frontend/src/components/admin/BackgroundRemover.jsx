import { useState } from 'react'
import { Sparkles } from 'lucide-react'

import { quitarFondoInteligente } from '../../lib/backgroundRemoval'
import './BackgroundRemover.css'

// Recordar entre usos si el modelo de IA ya se descargó (para no repetir el
// aviso de "primera vez"). No es estado de React: vive mientras viva la página.
let modeloDescargado = false

const COPY_FASE = {
  analizando: 'Analizando imagen…',
  recortando: 'Quitando fondo…',
  'procesando-ia': 'Procesando con IA…',
}

/**
 * Botón "Quitar fondo" que procesa la imagen EN EL NAVEGADOR. Internamente
 * decide la vía: flood-fill para packshots de fondo blanco (instantáneo) o IA
 * para fondos reales (lazy-load del modelo). Una vez procesada, muestra el
 * toggle Original / Sin fondo. Si falla, aviso suave y se mantiene la original.
 */
export default function BackgroundRemover({ source, noBgUrl, useNoBg, onProcessed, onToggle }) {
  const [fase, setFase] = useState(null) // null = inactivo
  const [progreso, setProgreso] = useState(null) // % de descarga del modelo IA
  const [error, setError] = useState(null)
  const procesado = Boolean(noBgUrl)
  const cargando = fase !== null

  async function quitarFondo() {
    if (!source) return
    setFase('analizando')
    setProgreso(null)
    setError(null)
    try {
      const blob = await quitarFondoInteligente(source, {
        onPhase: (f) => {
          if (f === 'procesando-ia') modeloDescargado = true
          setFase(f)
        },
        onProgress: setProgreso,
      })
      onProcessed(URL.createObjectURL(blob))
    } catch {
      setError('No se pudo quitar el fondo. Se mantiene la imagen original.')
    } finally {
      setFase(null)
      setProgreso(null)
    }
  }

  const esIA = fase === 'cargando-ia' || fase === 'procesando-ia'
  let etiqueta = 'Quitar fondo'
  if (fase === 'cargando-ia') {
    etiqueta =
      progreso != null
        ? `Descargando IA… ${progreso}%`
        : modeloDescargado
          ? 'Cargando IA…'
          : 'Preparando IA, solo la primera vez…'
  } else if (cargando) {
    etiqueta = COPY_FASE[fase] ?? 'Quitando fondo…'
  }

  return (
    <div className="bgremover">
      {procesado ? (
        <div className="bgremover__toggle" role="group" aria-label="Versión de la imagen">
          <button
            type="button"
            className={!useNoBg ? 'is-on' : ''}
            aria-pressed={!useNoBg}
            onClick={() => onToggle(false)}
          >
            Original
          </button>
          <button
            type="button"
            className={useNoBg ? 'is-on' : ''}
            aria-pressed={useNoBg}
            onClick={() => onToggle(true)}
          >
            Sin fondo
          </button>
        </div>
      ) : (
        <button type="button" className="bgremover__btn" onClick={quitarFondo} disabled={cargando}>
          <Sparkles size={16} aria-hidden="true" />
          {etiqueta}
        </button>
      )}
      {esIA && !modeloDescargado && (
        <p className="bgremover__hint">La primera vez se descarga el modelo; puede tardar un poco.</p>
      )}
      {error && (
        <p className="bgremover__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
