import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'

import { cropGeometry, EXPORT_W } from '../../lib/imageCrop'
import './ImageCropper.css'

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max)
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

/**
 * Editor de encuadre dentro del marco de arco: arrastrar para recolocar, zoom
 * con rueda / slider / pinch. La misma geometría (cropGeometry) posiciona la
 * imagen en pantalla y exporta el canvas, de ahí el WYSIWYG. Controlado por el
 * padre (crop + onCropChange).
 */
export default function ImageCropper({ image, crop, onCropChange, onReset, minZoom = 0.2, maxZoom = 4 }) {
  const frameRef = useRef(null)
  const [frameW, setFrameW] = useState(0)

  // Snapshot para el listener NATIVO de rueda (se asigna en efecto, no en render).
  const latest = useRef({ crop, minZoom, maxZoom, onCropChange })
  useEffect(() => {
    latest.current = { crop, minZoom, maxZoom, onCropChange }
  })

  const pointers = useRef(new Map())
  const lastPan = useRef(null)
  const lastDist = useRef(null)

  // Mide el ancho mostrado del marco para reescalar la geometría de exportación.
  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    const update = () => setFrameW(el.clientWidth)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Rueda = zoom (listener nativo no pasivo para poder preventDefault).
  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    const onWheel = (e) => {
      e.preventDefault()
      const { crop: c, minZoom: mn, maxZoom: mx, onCropChange: emit } = latest.current
      const factor = e.deltaY < 0 ? 1.08 : 0.92
      emit({ ...c, zoom: clamp(c.zoom * factor, mn, mx) })
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const displayScale = frameW ? frameW / EXPORT_W : 0
  const geo = cropGeometry(image, crop)
  const imgStyle = {
    left: `${geo.dx * displayScale}px`,
    top: `${geo.dy * displayScale}px`,
    width: `${geo.drawnW * displayScale}px`,
    height: `${geo.drawnH * displayScale}px`,
  }

  function onPointerDown(e) {
    frameRef.current?.setPointerCapture?.(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 1) lastPan.current = { x: e.clientX, y: e.clientY }
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      lastDist.current = distance(a, b)
    }
  }

  function onPointerMove(e) {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const pts = [...pointers.current.values()]

    if (pts.length >= 2) {
      const d = distance(pts[0], pts[1])
      if (lastDist.current) {
        onCropChange({ ...crop, zoom: clamp(crop.zoom * (d / lastDist.current), minZoom, maxZoom) })
      }
      lastDist.current = d
    } else if (lastPan.current && displayScale) {
      const ddx = (e.clientX - lastPan.current.x) / displayScale
      const ddy = (e.clientY - lastPan.current.y) / displayScale
      lastPan.current = { x: e.clientX, y: e.clientY }
      onCropChange({ ...crop, x: crop.x + ddx, y: crop.y + ddy })
    }
  }

  function onPointerUp(e) {
    pointers.current.delete(e.pointerId)
    lastDist.current = null
    const rest = [...pointers.current.values()]
    lastPan.current = rest.length ? { x: rest[0].x, y: rest[0].y } : null
  }

  return (
    <div className="cropper">
      <div
        className="cropper__frame"
        ref={frameRef}
        role="application"
        aria-label="Encuadre: arrastra para mover, rueda o slider para el zoom"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <img className="cropper__img" src={image.src} alt="" draggable="false" style={imgStyle} />
      </div>

      <div className="cropper__controls">
        <input
          className="cropper__slider"
          type="range"
          min={minZoom}
          max={maxZoom}
          step="0.01"
          value={crop.zoom}
          onChange={(e) => onCropChange({ ...crop, zoom: Number(e.target.value) })}
          aria-label="Zoom"
        />
        <button type="button" className="cropper__reset" onClick={onReset}>
          <RotateCcw size={14} aria-hidden="true" /> Restablecer
        </button>
      </div>
    </div>
  )
}
