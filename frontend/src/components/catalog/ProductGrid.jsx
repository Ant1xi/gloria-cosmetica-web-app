import EmptyState from '../common/EmptyState'
import ErrorState from '../common/ErrorState'
import LoadingState from '../common/LoadingState'
import ProductCard from './ProductCard'
import './ProductGrid.css'

/** Rejilla responsive que conmuta entre carga, error, vacío y resultados. */
export default function ProductGrid({ products, loading, error, isEmpty, onRetry }) {
  if (loading) return <LoadingState count={8} />
  if (error) return <ErrorState message={error.message} onRetry={onRetry} />
  if (isEmpty) return <EmptyState />

  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
