import { useState } from 'react'
import { Sparkles } from 'lucide-react'

import './BackgroundRemover.css'

// Carga perezosa de la librería de IA: solo se descarga la primera vez que se usa.
let removeBgFn = null
let modeloUsadoAlgunaVez = false

async function getRemover() {
  if (!removeBgFn) {
    const mod = await import('@imgly/background-removal')
    removeBgFn = mod.removeBackground
  }
  return removeBgFn
}

/**
 * Botón "Quitar fondo (IA)" que procesa la imagen EN EL NAVEGADOR (lazy-load).
 * Una vez procesada, muestra el toggle Original / Sin fondo. Si falla o el
 * navegador no soporta, aviso suave y se mantiene la original (nunca bloquea).
 */
export default function BackgroundRemover({ source, noBgUrl, useNoBg, onProcessed, onToggle }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const procesado = Boolean(noBgUrl)

  async function quitarFondo() {
    if (!source) return
    setLoading(true)
    setError(null)
    try {
      const remove = await getRemover()
      // `source` puede ser un Blob/File (subida nueva) o una URL (imagen existente).
      const blob = await remove(source, { output: { format: 'image/png' } })
      modeloUsadoAlgunaVez = true
      onProcessed(URL.createObjectURL(blob))
    } catch {
      setError('No se pudo quitar el fondo. Se mantiene la imagen original.')
    } finally {
      setLoading(false)
    }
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
        <button type="button" className="bgremover__btn" onClick={quitarFondo} disabled={loading}>
          <Sparkles size={16} aria-hidden="true" />
          {loading
            ? modeloUsadoAlgunaVez
              ? 'Procesando…'
              : 'Preparando IA, solo la primera vez…'
            : 'Quitar fondo (IA)'}
        </button>
      )}
      {loading && !modeloUsadoAlgunaVez && (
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
