import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { useMediaQuery } from '../../hooks/useMediaQuery'
import ErrorState from '../common/ErrorState'
import LoadingState from '../common/LoadingState'
import CoverflowCardMedia from './CoverflowCardMedia'
import CoverflowInfo from './CoverflowInfo'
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
                <CoverflowCardMedia product={p} />
              </div>
            )
          })}
        </div>
      </div>

      <div className="coverflow__info" key={idx}>
        <CoverflowInfo product={activo} />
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
