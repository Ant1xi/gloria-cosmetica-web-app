import { useState } from 'react'

import ProductIcon from '../../assets/icons/productIcons'
import { ICON_BY_SLUG } from '../../lib/constants'
import './ProductPhoto.css'

/**
 * Foto del producto recortada por el arco dorado. Si hay imagen (y carga bien),
 * la muestra; si no hay o falla la carga, cae a un placeholder con el icono del
 * tipo de producto. El icono sale de `icono` del DTO, o de la categoría como
 * respaldo.
 */
export default function ProductPhoto({ imagenUrl, nombre, icono, categoriaSlug }) {
  // Guarda la URL que falló (no un booleano) para que al cambiar de imagen se
  // reintente sola, sin setState en efecto.
  const [failedUrl, setFailedUrl] = useState(null)
  const tipo = icono ?? ICON_BY_SLUG[categoriaSlug] ?? 'frasco'
  const showImg = Boolean(imagenUrl) && failedUrl !== imagenUrl

  return (
    <div className="foto-wrap">
      <div className="foto-oro">
        {showImg ? (
          <div className="foto">
            <img
              src={imagenUrl}
              alt={nombre}
              loading="lazy"
              onError={() => setFailedUrl(imagenUrl)}
            />
          </div>
        ) : (
          <div className="foto foto--ph">
            <ProductIcon type={tipo} />
            <span className="foto__lbl">Tu foto aquí</span>
          </div>
        )}
      </div>
    </div>
  )
}
