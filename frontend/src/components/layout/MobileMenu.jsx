import { buildWhatsAppUrl } from '../../lib/whatsapp'
import NavLinks from './NavLinks'
import './MobileMenu.css'

/** Menú desplegable para móvil. Controlado por el Header. */
export default function MobileMenu({ open, onClose }) {
  return (
    <nav
      className={`mmenu ${open ? 'mmenu--open' : ''}`}
      aria-label="Menú"
      aria-hidden={!open}
    >
      <NavLinks variant="mobile" onNavigate={onClose} />
      <a
        className="mmenu__link"
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClose}
      >
        Pedir por WhatsApp
      </a>
    </nav>
  )
}
