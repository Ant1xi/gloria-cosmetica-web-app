import { LogOut } from 'lucide-react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

import { useAuth } from '../../context/AuthContext'
import './AdminLayout.css'

/** Marco del panel admin: barra propia (sin mármol/cabecera pública) + contenido. */
export default function AdminLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="admin">
      <header className="admin__bar">
        <div className="admin__brand">
          <span className="admin__brand-name">GLORIA</span>
          <span className="admin__brand-tag">Almacén</span>
        </div>
        <nav className="admin__nav" aria-label="Panel">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              isActive ? 'admin__navlink admin__navlink--on' : 'admin__navlink'
            }
          >
            Productos
          </NavLink>
        </nav>
        <button type="button" className="admin__logout" onClick={handleLogout}>
          <LogOut size={16} aria-hidden="true" /> Salir
        </button>
      </header>
      <main className="admin__main">
        <div className="container">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
