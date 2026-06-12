import { formatPrecio } from '../../lib/format'

/** Precio + medida, p. ej. "39€ · 100 ml". Estilo en ProductCard.css. */
export default function PriceTag({ precio, med }) {
  return (
    <span className="precio">
      {formatPrecio(precio)} <small>· {med ?? 'ud.'}</small>
    </span>
  )
}
