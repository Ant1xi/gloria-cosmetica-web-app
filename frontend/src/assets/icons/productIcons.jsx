/**
 * Iconos de tipo de producto (frasco / tarro / pintalabios / gota), usados como
 * placeholder cuando un producto no tiene foto. Se corresponden con el valor
 * `icono` del DTO. Decorativos: aria-hidden.
 */
const PATHS = {
  frasco: {
    viewBox: '0 0 64 96',
    el: (
      <>
        <rect x="22" y="4" width="20" height="14" rx="2" />
        <path d="M20 18h24l4 12v54a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6V30z" />
        <line x1="16" y1="44" x2="48" y2="44" />
      </>
    ),
  },
  tarro: {
    viewBox: '0 0 72 86',
    el: (
      <>
        <rect x="14" y="6" width="44" height="14" rx="3" />
        <path d="M18 20h36v52a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8z" />
      </>
    ),
  },
  pintalabios: {
    viewBox: '0 0 48 96',
    el: (
      <>
        <path d="M14 36h20v44a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6z" />
        <path d="M16 36 22 8h4l6 28" />
      </>
    ),
  },
  gota: {
    viewBox: '0 0 64 90',
    el: <path d="M32 8C20 30 14 42 14 56a18 18 0 0 0 36 0c0-14-6-26-18-48z" />,
  },
}

export default function ProductIcon({ type = 'frasco', className = 'ic' }) {
  const icon = PATHS[type] ?? PATHS.frasco
  return (
    <svg
      className={className}
      viewBox={icon.viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      aria-hidden="true"
    >
      {icon.el}
    </svg>
  )
}
