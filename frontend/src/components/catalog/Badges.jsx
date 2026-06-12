import './Badges.css'

const DISPONIBILIDAD_LABEL = {
  SIN_STOCK: { label: 'Agotado', tone: 'agotado' },
  BAJO_ENCARGO: { label: 'Bajo encargo', tone: 'encargo' },
}

/**
 * Distintivos de estado de la tarjeta: liquidación y disponibilidad
 * (EN_STOCK no muestra badge). Devuelve siempre el contenedor para que el
 * layout del pie de tarjeta sea estable aunque no haya badges.
 */
export default function Badges({ disponibilidad, liquidacion }) {
  const items = []
  if (liquidacion) {
    items.push({ key: 'liq', label: 'Liquidación', tone: 'liquidacion' })
  }
  const disp = DISPONIBILIDAD_LABEL[disponibilidad]
  if (disp) {
    items.push({ key: 'disp', label: disp.label, tone: disp.tone })
  }
  return (
    <div className="badges">
      {items.map((b) => (
        <span key={b.key} className={`badge badge--${b.tone}`}>
          {b.label}
        </span>
      ))}
    </div>
  )
}
