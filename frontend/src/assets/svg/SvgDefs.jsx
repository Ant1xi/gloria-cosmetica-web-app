/**
 * Defs SVG compartidas, renderizadas una sola vez en el Layout para que
 * resuelvan en el mismo documento: el clip-path del arco de las fotos y los
 * símbolos reutilizables (corona del emblema, estrella de 8 puntas de las
 * cabeceras de sección).
 */
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <clipPath id="arco" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.42 Q0.08,0.05 0.5,0 Q0.92,0.05 1,0.42 L1,1 Z" />
        </clipPath>
      </defs>
      <symbol id="star8" viewBox="0 0 100 100">
        <g fill="none" stroke="currentColor" strokeWidth="5">
          <rect x="22" y="22" width="56" height="56" />
          <rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)" />
        </g>
      </symbol>
      <symbol id="crown" viewBox="0 0 60 36">
        <path
          d="M6 30h48l-4-20-10 9-10-15-10 15-10-9z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="6" cy="9" r="2.4" fill="currentColor" />
        <circle cx="54" cy="9" r="2.4" fill="currentColor" />
        <circle cx="30" cy="3" r="2.4" fill="currentColor" />
      </symbol>
    </svg>
  )
}
