import './MarbleBackground.css'

/**
 * Fondo de mármol (feTurbulence) + viñeta radial, fijos detrás de todo el
 * contenido. Decorativo: aria-hidden y sin eventos de puntero.
 */
export default function MarbleBackground() {
  return (
    <>
      <svg
        className="marble"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id="stone" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.009 0.016"
              numOctaves="6"
              seed="9"
              stitchTiles="stitch"
              result="n"
            />
            <feColorMatrix in="n" type="saturate" values="0" result="g" />
            <feComponentTransfer in="g" result="c">
              <feFuncR type="gamma" amplitude="1" exponent="2.6" offset="0" />
              <feFuncG type="gamma" amplitude="1" exponent="2.6" offset="0" />
              <feFuncB type="gamma" amplitude="1" exponent="2.6" offset="0" />
            </feComponentTransfer>
          </filter>
          <radialGradient id="floor" cx="50%" cy="0%" r="120%">
            <stop offset="0%" stopColor="#2a1d12" />
            <stop offset="55%" stopColor="#170f09" />
            <stop offset="100%" stopColor="#0c0805" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#floor)" />
        <rect
          width="100%"
          height="100%"
          filter="url(#stone)"
          opacity="0.5"
          style={{ mixBlendMode: 'soft-light' }}
        />
        <g fill="none" stroke="#C8973F" strokeWidth="1" opacity="0.1">
          <path d="M-50,160 C200,120 360,260 620,200 S1000,120 1500,240" />
          <path d="M-50,520 C260,470 420,610 760,540 S1200,470 1600,600" />
          <path d="M-50,900 C220,840 480,980 820,900 S1180,820 1600,960" />
          <path d="M200,-40 C260,300 120,520 300,860 S260,1200 360,1500" opacity="0.6" />
          <path d="M1100,-40 C1180,320 1020,560 1220,920" opacity="0.6" />
        </g>
      </svg>
      <div className="vign" aria-hidden="true" />
    </>
  )
}
