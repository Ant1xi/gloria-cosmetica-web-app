import { Link } from 'react-router-dom'

import { CATALOGO_ANCHOR, NAV_LINKS } from '../../lib/constants'

function scrollToCatalogo() {
  document
    .getElementById(CATALOGO_ANCHOR)
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/**
 * Enlaces del menú. Cada uno preselecciona una categoría (vía query param) y
 * hace scroll al catálogo. variant cambia el estilo (header vs menú móvil).
 */
export default function NavLinks({ variant = 'header', onNavigate }) {
  const cls = variant === 'header' ? 'nav__lnk' : 'mmenu__link'
  return NAV_LINKS.map(({ label, slug }) => (
    <Link
      key={slug}
      to={`/?categoria=${slug}`}
      className={cls}
      onClick={() => {
        scrollToCatalogo()
        onNavigate?.()
      }}
    >
      {label}
    </Link>
  ))
}
