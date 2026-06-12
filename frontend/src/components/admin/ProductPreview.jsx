import { useState } from 'react'

import ProductCard from '../catalog/ProductCard'
import CoverflowCardMedia from '../sections/CoverflowCardMedia'
import CoverflowInfo from '../sections/CoverflowInfo'
import './ProductPreview.css'

/**
 * Vista previa en vivo. "Tarjeta" reutiliza el ProductCard REAL del catálogo;
 * "Carrusel" reutiliza las piezas del coverflow (tarjeta activa flotante + panel
 * de info). El `producto` lo arma el formulario con placeholders cuando faltan
 * datos, así el panel nunca queda vacío.
 */
export default function ProductPreview({ producto }) {
  const [vista, setVista] = useState('tarjeta')

  return (
    <div className="preview">
      <div className="preview__toggle" role="group" aria-label="Vista previa">
        <button
          type="button"
          className={vista === 'tarjeta' ? 'is-on' : ''}
          aria-pressed={vista === 'tarjeta'}
          onClick={() => setVista('tarjeta')}
        >
          Tarjeta
        </button>
        <button
          type="button"
          className={vista === 'carrusel' ? 'is-on' : ''}
          aria-pressed={vista === 'carrusel'}
          onClick={() => setVista('carrusel')}
        >
          Carrusel
        </button>
      </div>

      {vista === 'tarjeta' ? (
        <div className="preview__card">
          <ProductCard product={producto} />
        </div>
      ) : (
        <div className="preview-cf">
          <div className="preview-cf__stage">
            <div className="coverflow__card is-active preview-cf__card">
              <CoverflowCardMedia product={producto} />
            </div>
          </div>
          <div className="coverflow__info">
            <CoverflowInfo product={producto} />
          </div>
        </div>
      )}
    </div>
  )
}
