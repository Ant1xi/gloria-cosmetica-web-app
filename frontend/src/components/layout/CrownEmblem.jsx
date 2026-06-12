import { Link } from 'react-router-dom'

import './CrownEmblem.css'

/** Emblema central: corona + GLORIA + subtítulo árabe. Enlaza al inicio. */
export default function CrownEmblem() {
  return (
    <Link to="/" className="emblema" aria-label="Gloria — inicio">
      <svg className="emblema__crown" viewBox="0 0 60 36" aria-hidden="true">
        <use href="#crown" />
      </svg>
      <span className="emblema__nombre">GLORIA</span>
      <span className="emblema__sub arabic" lang="ar">
        عطور ومستحضرات
      </span>
    </Link>
  )
}
