import './StateMessage.css'

/** Mensaje de error con opción de reintentar. */
export default function ErrorState({
  message = 'No se pudo cargar. Inténtalo de nuevo.',
  onRetry,
}) {
  return (
    <div className="state-msg" role="alert">
      <p className="state-msg__title">Algo ha ido mal</p>
      <p className="state-msg__hint">{message}</p>
      {onRetry && (
        <button type="button" className="state-msg__retry" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  )
}
