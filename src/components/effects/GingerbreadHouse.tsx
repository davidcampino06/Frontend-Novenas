/** Casita de jengibre nevada con árboles y regalos, para el inicio. SVG original. */
export default function GingerbreadHouse() {
  return (
    <svg className="house-art" viewBox="0 0 640 460" role="img" aria-label="Casita navideña nevada">
      <defs>
        <radialGradient id="window" cx="0.5" cy="0.6" r="0.7">
          <stop offset="0" stopColor="#ffe9a8" />
          <stop offset="1" stopColor="#f2a33a" />
        </radialGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9784d" />
          <stop offset="1" stopColor="#8f5634" />
        </linearGradient>
        <pattern id="cane" patternUnits="userSpaceOnUse" width="12" height="16" patternTransform="rotate(35)">
          <rect width="12" height="16" fill="#fbf7ef" />
          <rect width="12" height="7" fill="#c8323f" />
        </pattern>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#04161a" floodOpacity="0.45" />
        </filter>
      </defs>

      {/* isla de nieve */}
      <ellipse cx="320" cy="400" rx="300" ry="46" fill="#04161a" opacity="0.35" />
      <path d="M30 380 C80 350 180 352 320 350 C470 348 560 352 610 380 C620 400 590 418 520 420 C430 424 210 426 110 420 C50 416 18 400 30 380 Z" fill="#f7f3ea" filter="url(#soft)" />

      {/* árboles */}
      <g className="house-tree" transform="translate(88 376)">
        <path d="M0 -170 L52 -70 L28 -70 L66 0 L-66 0 L-28 -70 L-52 -70 Z" fill="#1f6b4f" />
        <path d="M0 -170 L18 -134 L-18 -134 Z M-36 -72 L36 -72 L28 -64 L-28 -64 Z" fill="#fff" />
        <circle cx="-14" cy="-96" r="5" fill="#c8323f" /><circle cx="18" cy="-40" r="5" fill="#e9b949" /><circle cx="-26" cy="-22" r="5" fill="#8fd3e8" />
      </g>
      <g className="house-tree" transform="translate(560 378) scale(0.8)">
        <path d="M0 -170 L52 -70 L28 -70 L66 0 L-66 0 L-28 -70 L-52 -70 Z" fill="#1f6b4f" />
        <path d="M0 -170 L18 -134 L-18 -134 Z" fill="#fff" />
        <circle cx="12" cy="-90" r="5" fill="#e9b949" /><circle cx="-20" cy="-36" r="5" fill="#c8323f" />
      </g>

      {/* casa */}
      <g filter="url(#soft)">
        <rect x="170" y="220" width="300" height="150" rx="6" fill="url(#wall)" />
        {/* torre */}
        <rect x="400" y="150" width="86" height="220" rx="6" fill="#a8693f" />
        <path d="M392 156 L443 40 L494 156 Z" fill="#d7a35a" />
        <path d="M392 156 C410 130 476 130 494 156 L494 168 C478 176 470 160 458 172 C446 160 436 176 424 166 C414 176 402 162 392 170 Z" fill="#fbf7ef" />
        <path d="M443 22 l6 12 13 2 -9 9 2 13 -12 -6 -12 6 2 -13 -9 -9 13 -2 Z" fill="#e9b949" className="house-star" />
        <rect x="422" y="196" width="42" height="56" rx="21" fill="url(#window)" className="house-glow" />
        {/* techo */}
        <path d="M148 232 L320 110 L492 232 Z" fill="#7b4429" />
        <path d="M138 236 C150 200 300 96 320 96 C340 96 490 200 502 236 C488 252 470 236 458 252 C444 236 430 254 414 244 C400 258 384 242 370 254 C356 240 340 258 324 246 C308 258 292 240 278 254 C262 240 248 256 234 246 C220 258 204 240 190 252 C176 238 158 254 138 236 Z" fill="#fbf7ef" />
        <rect x="236" y="120" width="30" height="58" fill="#8f5634" />
        <rect x="230" y="112" width="42" height="14" rx="6" fill="#fbf7ef" />
        {/* ventanas y puerta */}
        <rect x="196" y="270" width="64" height="58" rx="8" fill="url(#window)" className="house-glow" />
        <path d="M228 270 V328 M196 299 H260" stroke="#7b4429" strokeWidth="5" />
        <path d="M290 370 V300 C290 270 350 270 350 300 V370 Z" fill="#6b3b22" />
        <circle cx="338" cy="334" r="4" fill="#e9b949" />
        <circle cx="320" cy="300" r="14" fill="none" stroke="#2f7d5b" strokeWidth="6" />
        <circle cx="320" cy="287" r="3" fill="#c8323f" />
        {/* columnas de bastón de caramelo */}
        {[180, 268, 372].map((x) => <rect key={x} x={x} y="230" width="12" height="140" rx="6" fill="url(#cane)" />)}
        {/* gotitas de dulce */}
        {[205, 245, 300, 340, 395, 440].map((x, i) => <circle key={x} cx={x} cy={232 + (i % 2) * 6} r="5" fill={['#c8323f', '#e9b949', '#8fd3e8'][i % 3]} />)}
      </g>

      {/* regalos */}
      <g transform="translate(470 352)">
        <rect x="0" y="0" width="40" height="30" rx="3" fill="#c8323f" />
        <rect x="17" y="0" width="6" height="30" fill="#e9b949" />
        <rect x="46" y="8" width="30" height="22" rx="3" fill="#2f7d5b" />
        <rect x="58" y="8" width="5" height="22" fill="#fbf7ef" />
      </g>
      <g transform="translate(130 356)">
        <rect x="0" y="0" width="34" height="26" rx="3" fill="#8fd3e8" />
        <rect x="14" y="0" width="5" height="26" fill="#c8323f" />
      </g>
    </svg>
  )
}
