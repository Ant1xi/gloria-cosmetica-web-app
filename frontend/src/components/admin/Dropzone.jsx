import { useId, useState } from 'react'
import { ImagePlus, Loader2 } from 'lucide-react'

import './Dropzone.css'

const TIPOS = ['image/png', 'image/jpeg', 'image/webp']
const MB = 1024 * 1024

/**
 * Zona de subida con drag & drop o clic. Estados: idle / drag-over / cargando /
 * error. Valida tipo y tamaño en cliente antes de emitir el File. Accesible por
 * teclado: el input (oculto) es focusable y abre el diálogo con Enter/Espacio.
 */
export default function Dropzone({ onFile, loading = false, error = null, maxBytes = 5 * MB }) {
  const inputId = useId()
  const [dragOver, setDragOver] = useState(false)
  const [localError, setLocalError] = useState(null)

  function emit(file) {
    setLocalError(null)
    if (!file) return
    if (!TIPOS.includes(file.type)) {
      setLocalError('Formato no válido. Usa PNG, JPG o WEBP.')
      return
    }
    if (file.size > maxBytes) {
      setLocalError(`La imagen supera ${Math.round(maxBytes / MB)} MB.`)
      return
    }
    onFile(file)
  }

  const shownError = error ?? localError
  const state = loading ? 'loading' : dragOver ? 'dragover' : shownError ? 'error' : 'idle'

  return (
    <div
      className={`dropzone dropzone--${state}`}
      onDragOver={(e) => {
        e.preventDefault()
        if (!loading) setDragOver(true)
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragOver(false)
        if (!loading) emit(e.dataTransfer.files?.[0])
      }}
    >
      <input
        id={inputId}
        type="file"
        className="dropzone__input"
        accept={TIPOS.join(',')}
        disabled={loading}
        onChange={(e) => emit(e.target.files?.[0])}
      />
      <label htmlFor={inputId} className="dropzone__label">
        {loading ? (
          <>
            <Loader2 className="dropzone__spin" size={26} aria-hidden="true" />
            <span className="dropzone__title">Procesando…</span>
          </>
        ) : (
          <>
            <ImagePlus size={26} aria-hidden="true" />
            <span className="dropzone__title">Arrastra una imagen o haz clic</span>
            <span className="dropzone__hint">
              PNG, JPG o WEBP · máx {Math.round(maxBytes / MB)} MB
            </span>
          </>
        )}
      </label>
      {shownError && (
        <p className="dropzone__error" role="alert">
          {shownError}
        </p>
      )}
    </div>
  )
}
