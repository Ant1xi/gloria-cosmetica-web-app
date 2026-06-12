import './StateMessage.css'

/** Mensaje cuando no hay resultados para los filtros actuales. */
export default function EmptyState({
  title = 'No encontramos productos',
  hint = 'Prueba a cambiar los filtros o la búsqueda.',
}) {
  return (
    <div className="state-msg" role="status">
      <p className="state-msg__title">{title}</p>
      <p className="state-msg__hint">{hint}</p>
    </div>
  )
}
