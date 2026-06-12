// Tamaño de exportación del encuadre (relación 3:4, como la foto de la tarjeta).
export const EXPORT_W = 600
export const EXPORT_H = 800

/** Carga una imagen (URL, dataURL u object URL) como HTMLImageElement. */
export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('No se pudo cargar la imagen'))
    img.src = src
  })
}

export function coverScale(imgW, imgH, frameW, frameH) {
  return Math.max(frameW / imgW, frameH / imgH)
}

export function containScale(imgW, imgH, frameW, frameH) {
  return Math.min(frameW / imgW, frameH / imgH)
}

/**
 * Zoom (relativo a "cover": 1 = cubre el marco) con el que la imagen completa es
 * visible centrada. Es el zoom por defecto y el de "Restablecer".
 */
export function fitZoom(img) {
  const cover = coverScale(img.naturalWidth, img.naturalHeight, EXPORT_W, EXPORT_H)
  const contain = containScale(img.naturalWidth, img.naturalHeight, EXPORT_W, EXPORT_H)
  return contain / cover
}

/**
 * Geometría del encuadre en píxeles de exportación. `crop = { zoom, x, y }`
 * (x/y son el desplazamiento del centro de la imagen respecto al centro del
 * marco, en píxeles de exportación). La MISMA fórmula la usan el cropper (en
 * pantalla, reescalado) y la exportación a canvas, de ahí el WYSIWYG.
 */
export function cropGeometry(img, crop, exportW = EXPORT_W, exportH = EXPORT_H) {
  const cover = coverScale(img.naturalWidth, img.naturalHeight, exportW, exportH)
  const eff = cover * crop.zoom
  const drawnW = img.naturalWidth * eff
  const drawnH = img.naturalHeight * eff
  return {
    drawnW,
    drawnH,
    dx: exportW / 2 + crop.x - drawnW / 2,
    dy: exportH / 2 + crop.y - drawnH / 2,
  }
}

/** Dibuja el encuadre actual en un canvas (PNG con transparencia). */
export function drawCropToCanvas(img, crop, exportW = EXPORT_W, exportH = EXPORT_H) {
  const canvas = document.createElement('canvas')
  canvas.width = exportW
  canvas.height = exportH
  const ctx = canvas.getContext('2d')
  const { drawnW, drawnH, dx, dy } = cropGeometry(img, crop, exportW, exportH)
  ctx.drawImage(img, dx, dy, drawnW, drawnH)
  return canvas
}

export function canvasToBlob(canvas, type = 'image/png') {
  return new Promise((resolve) => canvas.toBlob(resolve, type))
}
