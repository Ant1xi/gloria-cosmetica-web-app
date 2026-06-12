import { Link } from 'react-router-dom'

import './StubPage.css'

/** Página de mensaje centrado, reutilizada por 404 y los stubs de fases futuras. */
export default function StubPage({
  arabic,
  title,
  message,
  actionTo = '/',
  actionLabel = 'Volver al catálogo',
}) {
  return (
    <section className="stub container">
      {arabic && (
        <div className="stub__ar arabic" lang="ar">
          {arabic}
        </div>
      )}
      <h1 className="stub__title">{title}</h1>
      <p className="stub__msg">{message}</p>
      <Link className="stub__link" to={actionTo}>
        {actionLabel}
      </Link>
    </section>
  )
}
