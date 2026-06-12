import { ChevronLeft, ChevronRight } from 'lucide-react'

import { useCarousel } from '../../hooks/useCarousel'
import ProductCard from '../catalog/ProductCard'
import ErrorState from '../common/ErrorState'
import LoadingState from '../common/LoadingState'
import './FeaturedCarousel.css'

/** Carrusel de destacados. La lógica (perView, índice, resize) vive en useCarousel. */
export default function FeaturedCarousel({ products, loading, error, onRetry }) {
  const count = products.length
  const { viewportRef, index, maxIndex, next, prev, goTo, trackStyle, cardBasis } =
    useCarousel(count)

  if (loading) return <LoadingState count={4} />
  if (error) return <ErrorState message={error.message} onRetry={onRetry} />
  if (count === 0) return null

  return (
    <div
      className="carru"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Nuestra colección"
    >
      <button
        type="button"
        className="arrow arrow--prev"
        onClick={prev}
        disabled={index === 0}
        aria-label="Anterior"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        className="arrow arrow--next"
        onClick={next}
        disabled={index >= maxIndex}
        aria-label="Siguiente"
      >
        <ChevronRight size={20} />
      </button>

      <div className="track-wrap" ref={viewportRef}>
        <div className="track" style={trackStyle}>
          {products.map((p) => (
            <div className="track__slot" style={{ flex: `0 0 ${cardBasis}` }} key={p.id}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>

      {maxIndex > 0 && (
        <div className="dots">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              type="button"
              key={i}
              className={`dot ${i === index ? 'dot--on' : ''}`}
              aria-label={`Ir a la posición ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
