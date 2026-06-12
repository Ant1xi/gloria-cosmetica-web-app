import { useWhatsAppUrl } from '../../hooks/useWhatsApp'
import './FeaturedCoverflow.css'

/**
 * Panel de info flotante del coverflow: nombre árabe, nombre, descripción, props
 * y CTA de WhatsApp. Reutilizado por el carrusel y por la vista previa admin.
 */
export default function CoverflowInfo({ product }) {
  const url = useWhatsAppUrl(product)
  return (
    <>
      {product.nombreArabe && (
        <div className="coverflow__ar arabic" lang="ar">
          {product.nombreArabe}
        </div>
      )}
      <h3 className="coverflow__name">{product.nombre}</h3>
      <p className="coverflow__desc">{product.descripcion}</p>
      {product.propiedades?.length > 0 && (
        <div className="coverflow__props">
          {product.propiedades.map((prop) => (
            <span className="coverflow__prop" key={prop}>
              {prop}
            </span>
          ))}
        </div>
      )}
      <a className="coverflow__wa" href={url ?? '#'} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M.06 24l1.7-6.2A11.9 11.9 0 1 1 12 24a11.9 11.9 0 0 1-5.7-1.46L.06 24zM6.6 20.1l.36.22a9.9 9.9 0 1 0-3.3-3.34l.24.38-1 3.66 3.7-.92zM18 14.3c-.1-.16-.36-.26-.76-.46s-2.34-1.16-2.7-1.3-.62-.2-.88.2-1 1.3-1.24 1.56-.46.3-.86.1a8.1 8.1 0 0 1-2.38-1.47 9 9 0 0 1-1.65-2.05c-.17-.3 0-.46.13-.6s.3-.35.44-.53.2-.3.3-.5a.55.55 0 0 0 0-.52c0-.16-.88-2.12-1.2-2.9s-.64-.66-.88-.66h-.74a1.43 1.43 0 0 0-1.03.48 4.35 4.35 0 0 0-1.36 3.24 7.55 7.55 0 0 0 1.58 4 17.3 17.3 0 0 0 6.6 5.83c3.92 1.54 3.92 1 4.63.96a3.93 3.93 0 0 0 2.64-1.86 3.24 3.24 0 0 0 .23-1.86z" />
        </svg>
        Consultar por WhatsApp
      </a>
    </>
  )
}
