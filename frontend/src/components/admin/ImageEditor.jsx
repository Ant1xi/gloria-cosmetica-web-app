import { useEffect, useImperativeHandle, useRef, useState } from 'react'

import { canvasToBlob, drawCropToCanvas, fitZoom, loadImage } from '../../lib/imageCrop'
import BackgroundRemover from './BackgroundRemover'
import Dropzone from './Dropzone'
import ImageCropper from './ImageCropper'
import './ImageEditor.css'

/**
 * Orquesta el flujo de imagen: dropzone -> (opcional) quitar fondo IA ->
 * encuadre/zoom -> vista previa en vivo. Expone por ref { isDirty, exportBlob }
 * para que el formulario suba el encuadre exacto al guardar (preview = guardado).
 */
export default function ImageEditor({ currentUrl = '', onPreview, ref }) {
  const [originalUrl, setOriginalUrl] = useState(currentUrl || '')
  const [originalBlob, setOriginalBlob] = useState(null)
  const [noBgUrl, setNoBgUrl] = useState(null)
  const [useNoBg, setUseNoBg] = useState(false)
  const [activeImage, setActiveImage] = useState(null)
  const [crop, setCrop] = useState({ zoom: 1, x: 0, y: 0 })
  const [bounds, setBounds] = useState({ minZoom: 0.2, maxZoom: 4 })

  const dirty = useRef(false)
  const pendingReset = useRef(Boolean(currentUrl)) // en edición, reencuadra la existente
  const objectUrls = useRef([])

  const activeUrl = useNoBg && noBgUrl ? noBgUrl : originalUrl
  const source = originalBlob ?? originalUrl // para la IA: Blob (nueva) o URL (existente)

  function trackUrl(url) {
    objectUrls.current.push(url)
    return url
  }

  // Carga la imagen activa; si es nueva, reencuadra a "fit".
  useEffect(() => {
    if (!activeUrl) return
    let cancelled = false
    loadImage(activeUrl)
      .then((img) => {
        if (cancelled) return
        setActiveImage(img)
        if (pendingReset.current) {
          const fit = fitZoom(img)
          setCrop({ zoom: fit, x: 0, y: 0 })
          setBounds({ minZoom: fit * 0.4, maxZoom: Math.max(3, fit * 4) })
          pendingReset.current = false
        }
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [activeUrl])

  // Vista previa en vivo (debounced): el encuadre exacto que se guardará.
  useEffect(() => {
    if (!activeImage) {
      onPreview?.(null)
      return
    }
    const id = setTimeout(() => {
      const canvas = drawCropToCanvas(activeImage, crop)
      onPreview?.(canvas.toDataURL('image/png'))
    }, 100)
    return () => clearTimeout(id)
  }, [activeImage, crop, onPreview])

  // Libera los object URLs al desmontar.
  useEffect(() => () => objectUrls.current.forEach((u) => URL.revokeObjectURL(u)), [])

  useImperativeHandle(
    ref,
    () => ({
      isDirty: () => dirty.current && Boolean(activeImage),
      exportBlob: async () =>
        activeImage ? canvasToBlob(drawCropToCanvas(activeImage, crop), 'image/png') : null,
    }),
    [activeImage, crop],
  )

  function cargarArchivo(file) {
    dirty.current = true
    pendingReset.current = true
    setNoBgUrl(null)
    setUseNoBg(false)
    setOriginalBlob(file)
    setOriginalUrl(trackUrl(URL.createObjectURL(file)))
  }

  function onCropChange(next) {
    dirty.current = true
    setCrop(next)
  }

  function onReset() {
    if (!activeImage) return
    dirty.current = true
    setCrop({ zoom: fitZoom(activeImage), x: 0, y: 0 })
  }

  function onProcessed(url) {
    dirty.current = true
    setNoBgUrl(trackUrl(url))
    setUseNoBg(true)
  }

  function quitar() {
    dirty.current = true
    setOriginalUrl('')
    setOriginalBlob(null)
    setNoBgUrl(null)
    setUseNoBg(false)
    setActiveImage(null)
    onPreview?.(null)
  }

  if (!activeImage && !originalUrl) {
    return <Dropzone onFile={cargarArchivo} />
  }

  return (
    <div className="imageeditor">
      {activeImage && (
        <ImageCropper
          image={activeImage}
          crop={crop}
          onCropChange={onCropChange}
          onReset={onReset}
          minZoom={bounds.minZoom}
          maxZoom={bounds.maxZoom}
        />
      )}

      <BackgroundRemover
        source={source}
        noBgUrl={noBgUrl}
        useNoBg={useNoBg}
        onProcessed={onProcessed}
        onToggle={(v) => {
          dirty.current = true
          setUseNoBg(v)
        }}
      />

      <div className="imageeditor__actions">
        <label className="imageeditor__replace">
          Cambiar imagen
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) cargarArchivo(f)
            }}
          />
        </label>
        <button type="button" className="imageeditor__remove" onClick={quitar}>
          Quitar
        </button>
      </div>

      <p className="imageeditor__note">La imagen se guarda al crear/guardar el producto.</p>
    </div>
  )
}
