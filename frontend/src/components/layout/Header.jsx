import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

import { useWhatsAppUrl } from '../../hooks/useWhatsApp'
import CrownEmblem from './CrownEmblem'
import MobileMenu from './MobileMenu'
import NavLinks from './NavLinks'
import './Header.css'

/** Cabecera fija: enlaces, emblema, CTA de WhatsApp y menú móvil. */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const whatsappUrl = useWhatsAppUrl()

  // Los enlaces del menú lo cierran al pulsarlos (onClose); Escape también.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="header">
      <div className="container header__bar">
        <nav className="header__left" aria-label="Secciones">
          <NavLinks variant="header" />
        </nav>

        <CrownEmblem />

        <div className="header__right">
          <a
            className="header__cta"
            href={whatsappUrl ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedir por WhatsApp
          </a>
          <button
            className="header__burger"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
