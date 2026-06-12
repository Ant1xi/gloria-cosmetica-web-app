import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import ProductIcon from '../../assets/icons/productIcons'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useWhatsAppUrl } from '../../hooks/useWhatsApp'
import { ICON_BY_SLUG } from '../../lib/constants'
import ErrorState from '../common/ErrorState'
import LoadingState from '../common/LoadingState'
import './FeaturedCoverflow.css'

const DEPTH = 230
const ANGLE = 40
const AUTOPLAY_MS = 4200

function spacingFor(width) {
  return Math.min(260, width * 0.26)
}

/**
 * Carrusel 3D "coverflow" de destacados (trasladado de gloria-carrusel-3d.html).
 * Cada tarjeta se transforma según su distancia a la activa (translateX/Z +
 * rotateY + scale). Flechas, dots, arrastre, teclado y autoplay; respeta
 * prefers-reduced-motion (sin animación ni autoplay).
 */
export default function FeaturedCoverflow({ products, loading, error, onRetry }) {
  const n = products.length
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [spacing, setSpacing] = useState(220)
  const dragX = useRef(null)

  // Índice efectivo, acotado en render (sin setState en efecto) por si cambia n.
  const idx = n ? ((active % n) + n) % n : 0

  useEffect(() => {
    const update = () => setSpacing(spacingFor(window.innerWidth))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const goTo = useCallback((i) => setActive((prev) => (n ? (((i % n) + n) % n) : prev)), [n])
  const next = useCallback(() => setActive((a) => (n ? (a + 1) % n : a)), [n])
  const prev = useCallback(() => setActive((a) => (n ? (a - 1 + n) % n : a)), [n])

  // Autoplay: se reinicia en cada cambio de `active` (deps), como en la referencia.
  useEffect(() => {
    if (reducedMotion || paused || n <= 1) return
    const id = setInterval(next, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [reducedMotion, paused, n, active, next])

  function onPointerDown(e) {
    dragX.current = e.clientX
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  function onPointerMove(e) {
    if (dragX.current === null) return
    const dx = e.clientX - dragX.current
    if (Math.abs(dx) > 60) {
      if (dx > 0) prev()
      else next()
      dragX.current = e.clientX
    }
  }
  function onPointerUp() {
    dragX.current = null
  }
  function onKeyDown(e) {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }

  if (loading) return <LoadingState count={4} />
  if (error) return <ErrorState message={error.message} onRetry={onRetry} />
  if (n === 0) return null

  const activo = products[idx]

  return (
    <div className="coverflow-wrap">
      <div
        className="coverflow"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Colección destacada"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <button
          type="button"
          className="coverflow__arrow coverflow__arrow--prev"
          onClick={prev}
          aria-label="Anterior"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          className="coverflow__arrow coverflow__arrow--next"
          onClick={next}
          aria-label="Siguiente"
        >
          <ChevronRight size={22} />
        </button>

        <div className="coverflow__stage">
          {products.map((p, i) => {
            let rel = i - idx
            if (rel > n / 2) rel -= n
            if (rel < -n / 2) rel += n
            const abs = Math.abs(rel)
            const hidden = abs > 2
            const style = hidden
              ? {
                  opacity: 0,
                  pointerEvents: 'none',
                  zIndex: 0,
                  transform: `translateX(${rel > 0 ? spacing * 3 : -spacing * 3}px) translateZ(-520px) scale(.6)`,
                }
              : {
                  opacity: rel === 0 ? 1 : abs === 1 ? 0.62 : 0.28,
                  zIndex: 100 - abs,
                  pointerEvents: 'auto',
                  transform: `translateX(${rel * spacing}px) translateZ(${-abs * DEPTH}px) rotateY(${rel * -ANGLE}deg) scale(${rel === 0 ? 1.16 : 0.82 - (abs - 1) * 0.07})`,
                }
            return (
              <div
                key={p.id}
                className={`coverflow__card ${rel === 0 ? 'is-active' : ''}`}
                style={style}
                onClick={() => i !== idx && goTo(i)}
                aria-hidden={rel !== 0}
              >
                <div className="coverflow__glow" />
                <div className="coverflow__ring" />
                {p.imagenUrl ? (
                  <img src={p.imagenUrl} alt={p.nombre} draggable="false" />
                ) : (
                  <div className="coverflow__placeholder">
                    <ProductIcon
                      type={p.icono ?? ICON_BY_SLUG[p.categoriaSlug] ?? 'frasco'}
                      className="coverflow__icon"
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="coverflow__info" key={idx}>
        {activo.nombreArabe && (
          <div className="coverflow__ar arabic" lang="ar">
            {activo.nombreArabe}
          </div>
        )}
        <h3 className="coverflow__name">{activo.nombre}</h3>
        <p className="coverflow__desc">{activo.descripcion}</p>
        {activo.propiedades?.length > 0 && (
          <div className="coverflow__props">
            {activo.propiedades.map((prop) => (
              <span className="coverflow__prop" key={prop}>
                {prop}
              </span>
            ))}
          </div>
        )}
        <CoverflowWhatsApp product={activo} />
      </div>

      {n > 1 && (
        <div className="coverflow__dots">
          {products.map((p, i) => (
            <button
              type="button"
              key={p.id}
              className={`coverflow__dot ${i === idx ? 'is-on' : ''}`}
              aria-label={`Ir a ${p.nombre}`}
              aria-current={i === idx}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}

      <p className="coverflow__hint">
        Arrastra, usa las flechas ← → o pulsa un producto de los lados
      </p>
    </div>
  )
}

function CoverflowWhatsApp({ product }) {
  const url = useWhatsAppUrl(product)
  return (
    <a className="coverflow__wa" href={url ?? '#'} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M.06 24l1.7-6.2A11.9 11.9 0 1 1 12 24a11.9 11.9 0 0 1-5.7-1.46L.06 24zM6.6 20.1l.36.22a9.9 9.9 0 1 0-3.3-3.34l.24.38-1 3.66 3.7-.92zM18 14.3c-.1-.16-.36-.26-.76-.46s-2.34-1.16-2.7-1.3-.62-.2-.88.2-1 1.3-1.24 1.56-.46.3-.86.1a8.1 8.1 0 0 1-2.38-1.47 9 9 0 0 1-1.65-2.05c-.17-.3 0-.46.13-.6s.3-.35.44-.53.2-.3.3-.5a.55.55 0 0 0 0-.52c0-.16-.88-2.12-1.2-2.9s-.64-.66-.88-.66h-.74a1.43 1.43 0 0 0-1.03.48 4.35 4.35 0 0 0-1.36 3.24 7.55 7.55 0 0 0 1.58 4 17.3 17.3 0 0 0 6.6 5.83c3.92 1.54 3.92 1 4.63.96a3.93 3.93 0 0 0 2.64-1.86 3.24 3.24 0 0 0 .23-1.86z" />
      </svg>
      Consultar por WhatsApp
    </a>
  )
}
