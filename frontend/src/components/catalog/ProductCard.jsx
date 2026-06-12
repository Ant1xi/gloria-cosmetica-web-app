import WhatsAppButton from '../common/WhatsAppButton'
import Badges from './Badges'
import ProductPhoto from './ProductPhoto'
import PropChips from './PropChips'
import './ProductCard.css'

/** Tarjeta de producto: foto con arco, nombre árabe, descripción, chips, badges y CTA. Sin precio. */
export default function ProductCard({ product }) {
  const {
    nombre,
    nombreArabe,
    descripcion,
    med,
    imagenUrl,
    icono,
    categoriaSlug,
    propiedades,
    disponibilidad,
    liquidacion,
  } = product

  return (
    <article className="card">
      <ProductPhoto
        imagenUrl={imagenUrl}
        nombre={nombre}
        icono={icono}
        categoriaSlug={categoriaSlug}
      />
      <div className="cb">
        {nombreArabe && (
          <div className="cb__nar arabic" lang="ar">
            {nombreArabe}
          </div>
        )}
        <h3 className="cb__title">{nombre}</h3>
        <p className="cb__desc">{descripcion}</p>
        <PropChips props={propiedades} />
        <div className="cf">
          <div className="cf__left">
            {med && <span className="cf__med">{med}</span>}
            <Badges disponibilidad={disponibilidad} liquidacion={liquidacion} />
          </div>
          <WhatsAppButton product={product} />
        </div>
      </div>
    </article>
  )
}
