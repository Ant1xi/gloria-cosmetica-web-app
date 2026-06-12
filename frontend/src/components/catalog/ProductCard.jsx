import WhatsAppButton from '../common/WhatsAppButton'
import PriceTag from './PriceTag'
import ProductPhoto from './ProductPhoto'
import PropChips from './PropChips'
import './ProductCard.css'

/** Tarjeta de producto: foto con arco, nombre árabe, descripción, chips, precio y CTA. */
export default function ProductCard({ product }) {
  const {
    nombre,
    nombreArabe,
    descripcion,
    precio,
    med,
    imagenUrl,
    icono,
    categoriaSlug,
    propiedades,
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
          <PriceTag precio={precio} med={med} />
          <WhatsAppButton product={product} />
        </div>
      </div>
    </article>
  )
}
