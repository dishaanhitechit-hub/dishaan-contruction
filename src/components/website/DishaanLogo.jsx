// Dishaan Hi-tech logo, built from plain shapes and strokes (no font dependency).
// Pass `animated` to play the intro animation (styles live in HeroLoader).

const INK = '#111111'
const RED = '#B3262B'
const YELLOW = '#F5C211'

export default function DishaanLogo({ animated = false, className = '', title = 'Dishaan Hi-tech' }) {
  const a = animated ? 'dhl-anim' : ''
  return (
    <svg
      viewBox="-2 -2 388 138"
      className={`${a} ${className}`}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>

      {/* DISHAAN — solid letters (the final, clean look) */}
      <g className="dhl-word-solid" transform="translate(0 2) scale(1.08)" fill={INK}>
        <path
          fillRule="evenodd"
          d="M0 0 H10 Q22.1 0 22.1 15 Q22.1 30 10 30 H0 Z M6.2 6.2 H10 Q15.9 6.2 15.9 15 Q15.9 23.8 10 23.8 H6.2 Z"
        />
        <rect x="23.9" y="0" width="6.2" height="30" />
        <path
          d="M50 7.5 Q48.5 3 41.5 3 Q34.5 3 34.5 9 Q34.5 13.8 41.5 15 Q50 16.2 50 21.5 Q50 27 42 27 Q35 27 33.5 22"
          fill="none"
          stroke={INK}
          strokeWidth="6.2"
        />
        <path d="M53.9 0 H60.1 V11.9 H70.9 V0 H77.1 V30 H70.9 V18.1 H60.1 V30 H53.9 Z" />
        <path fillRule="evenodd" d="M77 30 L87 0 H93 L103 30 H96.5 L94.4 23.5 H85.6 L83.5 30 Z M87.5 18 H92.5 L90 10.5 Z" />
        <path fillRule="evenodd" d="M102 30 L112 0 H118 L128 30 H121.5 L119.4 23.5 H110.6 L108.5 30 Z M112.5 18 H117.5 L115 10.5 Z" />
        <path d="M127.9 30 V0 H134.4 L145.9 18.5 V0 H152.1 V30 H145.6 L134.1 11.5 V30 Z" />
      </g>

      {/* DISHAAN — pen strokes, only used while the intro animation draws */}
      {animated && (
      <g
        className="dhl-word"
        transform="translate(0 2) scale(1.08)"
        fill="none"
        stroke={INK}
        strokeWidth="6.2"
        strokeLinejoin="miter"
        strokeLinecap="butt"
      >
        <path pathLength="1" d="M3 3 H10 Q19 3 19 15 Q19 27 10 27 H3 Z" />
        <path pathLength="1" d="M27 3 V27" />
        <path pathLength="1" d="M50 7.5 Q48.5 3 41.5 3 Q34.5 3 34.5 9 Q34.5 13.8 41.5 15 Q50 16.2 50 21.5 Q50 27 42 27 Q35 27 33.5 22" />
        <path pathLength="1" d="M57 3 V27 M74 3 V27 M57 15 H74" />
        <path pathLength="1" d="M80 27.5 L90 2.5 L100 27.5 M84 19 H96" />
        <path pathLength="1" d="M105 27.5 L115 2.5 L125 27.5 M109 19 H121" />
        <path pathLength="1" d="M131 27.5 V3 L149 27 V2.5" />
      </g>
      )}

      {/* Red speed lines */}
      <g fill={RED}>
        <rect className="dhl-line dhl-line-1" x="180" y="20" width="202" height="3.5" />
        <rect className="dhl-line dhl-line-2" x="180" y="27.5" width="198" height="3.5" />
        <rect className="dhl-line dhl-line-3" x="180" y="35" width="194" height="3.5" />
      </g>

      {/* "Hi" block */}
      <rect className="dhl-box" x="0" y="42" width="86" height="90" fill={INK} />
      <g className="dhl-hi" fill="#FFFFFF">
        <rect x="8" y="51" width="16" height="73" />
        <rect x="36" y="51" width="16" height="73" />
        <rect x="23" y="79" width="14" height="15" />
        <rect x="60" y="73" width="16" height="51" />
      </g>
      <rect className="dhl-dot" x="60" y="51" width="16" height="16" fill={YELLOW} />

      {/* -tech */}
      <rect className="dhl-dash" x="92" y="91" width="16" height="11" fill={INK} />
      <g
        className="dhl-tech"
        fill="none"
        stroke={INK}
        strokeWidth="17"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      >
        <path pathLength="1" d="M129 42 V110 Q129 123.5 142.5 123.5 H147" />
        <path pathLength="1" d="M116 70 H148" />
        <path pathLength="1" d="M160.5 97 H213.5 A26.5 26.5 0 1 0 205.7 115.7" />
        <path pathLength="1" d="M282.3 80 A26.5 26.5 0 1 0 282.3 114" />
        <path pathLength="1" d="M300 42 V132 M300 132 V96 A24 24 0 0 1 348 96 V132" />
      </g>
    </svg>
  )
}
