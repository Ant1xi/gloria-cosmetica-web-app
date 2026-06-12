import StubPage from '../StubPage'

/**
 * Panel de administración — STUB para una fase posterior (requerirá auth).
 * Está FUERA del Layout público a propósito: tendrá su propio marco (sin
 * cabecera/mármol) cuando se implemente.
 */
export default function AdminPage() {
  return (
    <StubPage
      title="Panel de administración"
      message="El panel para gestionar el catálogo llegará en una fase posterior, con acceso protegido."
    />
  )
}
