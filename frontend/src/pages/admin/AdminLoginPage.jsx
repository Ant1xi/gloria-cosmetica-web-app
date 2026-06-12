import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

import { useAuth } from '../../context/AuthContext'
import './AdminLoginPage.css'

/** Acceso del admin. Tras el login guarda el token y entra al panel. */
export default function AdminLoginPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />
  }

  const from = location.state?.from?.pathname ?? '/admin'

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(
        err.status === 401
          ? 'Credenciales inválidas.'
          : (err.message ?? 'No se pudo iniciar sesión.'),
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="adminlogin">
      <form className="adminlogin__card" onSubmit={handleSubmit}>
        <div className="adminlogin__brand">
          <span className="adminlogin__name">GLORIA</span>
          <span className="adminlogin__tag">Acceso admin</span>
        </div>

        <label className="adminlogin__field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label className="adminlogin__field">
          <span>Contraseña</span>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && (
          <p className="adminlogin__error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="adminlogin__submit" disabled={submitting}>
          {submitting ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </div>
  )
}
