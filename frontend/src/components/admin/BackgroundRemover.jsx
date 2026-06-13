import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'

import { detectarFondoBlanco, quitarFondoBlanco } from '../../lib/backgroundRemoval'
import './BackgroundRemover.css'

/**
 * Botón "Quitar fondo blanco": recorta el fondo EN EL NAVEGADOR (flood-fill,
 * sin IA). Solo se activa cuando la imagen original tiene un fondo blanco casi
 * uniforme; si no, queda deshabilitado con un aviso. Una vez procesada, muestra
 * el toggle Original / Sin fondo. Si falla, aviso suave y se mantiene la original.
 */
export default function BackgroundRemover({ source, noBgUrl, useNoBg, onProcessed, onToggle }) {
  const [esBlanco, setEsBlanco] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const procesado = Boolean(noBgUrl)

  // Detecta si la imagen original tiene fondo blanco (habilita el botón).
  useEffect(() => {
    let cancelado = false
    detectarFondoBlanco(source).then((b) => {
      if (!cancelado) setEsBlanco(b)
    })
    return () => {
      cancelado = true
    }
  }, [source])

  async function quitarFondo() {
    if (!source || !esBlanco) return
    setLoading(true)
    setError(null)
    try {
      const blob = await quitarFondoBlanco(source)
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
        <button
          type="button"
          className={`bgremover__btn${loading ? ' bgremover__btn--loading' : ''}`}
          onClick={quitarFondo}
          disabled={loading || !esBlanco}
          title={!esBlanco ? 'Disponible para fotos con fondo blanco' : undefined}
        >
          <Sparkles size={16} aria-hidden="true" />
          {loading ? 'Quitando fondo…' : 'Quitar fondo blanco'}
        </button>
      )}
      {error && (
        <p className="bgremover__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
