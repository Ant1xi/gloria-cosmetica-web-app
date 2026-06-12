import ProductIcon from '../../assets/icons/productIcons'
import { ICON_BY_SLUG } from '../../lib/constants'
import './FeaturedCoverflow.css'

/**
 * Contenido visual de una tarjeta del coverflow: brillo, anillo e imagen (o
 * placeholder por tipo). Reutilizado por el carrusel y por la vista previa admin.
 */
export default function CoverflowCardMedia({ product }) {
  return (
    <>
      <div className="coverflow__glow" />
      <div className="coverflow__ring" />
      {product.imagenUrl ? (
        <img src={product.imagenUrl} alt={product.nombre} draggable="false" />
      ) : (
        <div className="coverflow__placeholder">
          <ProductIcon
            type={product.icono ?? ICON_BY_SLUG[product.categoriaSlug] ?? 'frasco'}
            className="coverflow__icon"
          />
        </div>
      )}
    </>
  )
}
