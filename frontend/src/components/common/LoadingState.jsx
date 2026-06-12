import './LoadingState.css'

/** Tarjetas esqueleto mientras carga el listado. */
export default function LoadingState({ count = 8 }) {
  return (
    <div className="skeleton-grid" aria-busy="true" aria-label="Cargando productos">
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton-foto" />
          <div className="skeleton-line skeleton-line--lg" />
          <div className="skeleton-line" />
          <div className="skeleton-line skeleton-line--sm" />
        </div>
      ))}
    </div>
  )
}
