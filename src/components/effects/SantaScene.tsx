/**
 * Escena nocturna animada: luna, aurora, estrellas, pueblo nevado y Santa en su trineo
 * con cuatro renos galopando por el cielo. Todo es SVG + CSS (ver .scene-* en theme.css).
 */

// Estrellas con posiciones fijas (pseudoaleatorias) para que no cambien en cada render.
const stars = Array.from({ length: 70 }, (_, i) => {
  const rand = (seed: number) => {
    const x = Math.sin(seed * 9301 + 49297) * 233280
    return x - Math.floor(x)
  }
  return { x: rand(i + 1) * 1600, y: rand(i + 101) * 520, r: rand(i + 201) * 1.6 + 0.4, delay: rand(i + 301) * 4 }
})

function Leg({ x, back = false, delay }: { x: number; back?: boolean; delay: number }) {
  return (
    <g transform={`translate(${x} 6)`}>
      <g className={`scene-leg ${back ? 'back' : 'front'}`} style={{ animationDelay: `${delay}s` }}>
        <path d="M-4.5 0 H4.5 L3.5 30 L5 40 H-3 L-3.5 30 Z" fill="currentColor" />
        <rect x="-3.5" y="38" width="9" height="5" rx="1.5" fill="#3a2418" />
      </g>
    </g>
  )
}

function Reindeer({ x, y, delay, scale = 1 }: { x: number; y: number; delay: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="scene-reindeer" style={{ color: '#7b4f33' }}>
      {/* patas traseras al fondo (más oscuras) */}
      <g style={{ color: '#5f3b26' }}>
        <Leg x={-30} back delay={delay + 0.12} />
        <Leg x={28} delay={delay + 0.12} />
      </g>
      <ellipse cx="0" cy="0" rx="46" ry="19" fill="#8a5a3c" />
      <ellipse cx="4" cy="8" rx="30" ry="8" fill="#c79c74" />
      <ellipse cx="-47" cy="-9" rx="7" ry="5" fill="#f4ead8" />
      <path d="M26 -12 L42 -15 L64 -46 L50 -52 Z" fill="#8a5a3c" />
      <ellipse cx="62" cy="-50" rx="16" ry="10" transform="rotate(-14 62 -50)" fill="#8a5a3c" />
      <ellipse cx="77" cy="-45" rx="8.5" ry="6" fill="#a06d4b" />
      <circle cx="84" cy="-46" r="3" fill="#3a2418" />
      <ellipse cx="51" cy="-58" rx="7" ry="3.5" transform="rotate(-35 51 -58)" fill="#6e4429" />
      <circle cx="64" cy="-53" r="2" fill="#1d120c" />
      <path d="M58 -58 C56 -74 50 -82 43 -92 M54 -72 C47 -73 42 -76 37 -82 M64 -60 C67 -76 73 -84 81 -92 M69 -74 C76 -74 80 -78 85 -83" stroke="#ead6ae" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M36 -18 Q46 -10 40 -2" stroke="#b3202f" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="41" cy="-4" r="3.2" fill="#e9b949" />
      <Leg x={-34} back delay={delay} />
      <Leg x={32} delay={delay} />
    </g>
  )
}

function Sleigh() {
  return (
    <g>
      {/* costal de regalos */}
      <ellipse cx="52" cy="-46" rx="40" ry="34" fill="#7a5233" />
      <rect x="18" y="-92" width="26" height="24" rx="3" fill="#2f7d5b" />
      <rect x="29" y="-92" width="4" height="24" fill="#e9b949" />
      <rect x="50" y="-104" width="30" height="28" rx="3" fill="#c8323f" />
      <rect x="62" y="-104" width="5" height="28" fill="#f4ead8" />
      <rect x="74" y="-84" width="22" height="20" rx="3" fill="#8fd3e8" />
      {/* Santa */}
      <ellipse cx="140" cy="-34" rx="30" ry="32" fill="#c8323f" />
      <rect x="111" y="-30" width="58" height="8" fill="#2a1a12" />
      <rect x="135" y="-31" width="10" height="10" rx="1.5" fill="#e9b949" />
      <path d="M150 -48 Q172 -46 188 -34" stroke="#c8323f" strokeWidth="12" strokeLinecap="round" fill="none" />
      <circle cx="190" cy="-33" r="7" fill="#f4ead8" />
      <circle cx="150" cy="-74" r="14" fill="#f2c9a5" />
      <path d="M134 -72 Q136 -46 152 -44 Q168 -46 168 -70 Q160 -62 152 -63 Q142 -62 134 -72 Z" fill="#fbf7ef" />
      <path d="M134 -82 Q148 -112 178 -104 Q170 -96 166 -84 Z" fill="#c8323f" />
      <circle cx="180" cy="-104" r="6" fill="#fbf7ef" />
      <rect x="131" y="-88" width="38" height="9" rx="4.5" fill="#fbf7ef" />
      <circle cx="156" cy="-76" r="1.8" fill="#2a1a12" />
      {/* trineo */}
      <path d="M8 22 C4 -26 52 -40 84 -18 L196 -18 C218 -18 222 10 206 30 L44 30 C24 30 10 30 8 22 Z" fill="#b3202f" stroke="#e9b949" strokeWidth="4" />
      <path d="M30 6 C60 -4 120 -2 196 4" stroke="#e9b949" strokeWidth="2.5" fill="none" opacity="0.8" />
      <path d="M50 30 L46 52 M110 30 L110 52 M180 30 L184 52" stroke="#e9b949" strokeWidth="4" />
      <path d="M-6 52 H214 C246 52 250 26 234 18" stroke="#e9b949" strokeWidth="6" fill="none" strokeLinecap="round" />
    </g>
  )
}

export default function SantaScene() {
  return (
    <div className="scene" aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#060f1f" />
            <stop offset="0.55" stopColor="#0d2a3d" />
            <stop offset="1" stopColor="#14444a" />
          </linearGradient>
          <radialGradient id="moon" cx="0.42" cy="0.38" r="0.7">
            <stop offset="0" stopColor="#fffdf3" />
            <stop offset="0.7" stopColor="#f1e7c8" />
            <stop offset="1" stopColor="#dccfa6" />
          </radialGradient>
          <radialGradient id="moonGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff6d6" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff6d6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="aurora" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fd6a9" stopOpacity="0" />
            <stop offset="0.5" stopColor="#5fe0a8" stopOpacity="0.75" />
            <stop offset="1" stopColor="#2f7d5b" stopOpacity="0" />
          </linearGradient>
          <filter id="blur30"><feGaussianBlur stdDeviation="30" /></filter>
          <filter id="cloudBlur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
          <radialGradient id="cloudLit" cx="0.5" cy="0.2" r="0.8">
            <stop offset="0" stopColor="#c9d4e0" stopOpacity="0.9" />
            <stop offset="1" stopColor="#3a5470" stopOpacity="0.85" />
          </radialGradient>
        </defs>

        <rect width="1600" height="900" fill="url(#sky)" />

        <g className="scene-aurora" filter="url(#blur30)">
          <path d="M1100 40 C1250 120 1300 260 1520 300 L1600 260 C1420 210 1380 90 1250 -20 Z" fill="url(#aurora)" />
          <path d="M1250 0 C1350 110 1420 200 1600 210 L1600 150 C1480 140 1430 60 1360 -20 Z" fill="url(#aurora)" opacity="0.7" />
        </g>

        {stars.map((star, i) => (
          <circle key={i} className="scene-star" cx={star.x} cy={star.y} r={star.r} fill="#fff" style={{ animationDelay: `${star.delay}s` }} />
        ))}

        <circle cx="1040" cy="330" r="380" fill="url(#moonGlow)" />
        <circle cx="1040" cy="330" r="205" fill="url(#moon)" />
        <g fill="#c9bb92" opacity="0.35">
          <circle cx="990" cy="280" r="26" />
          <circle cx="1090" cy="250" r="14" />
          <circle cx="1100" cy="380" r="34" />
          <circle cx="980" cy="390" r="12" />
          <circle cx="1040" cy="330" r="9" />
        </g>

        {/* nubes detrás de Santa, iluminadas por la luna */}
        <g className="scene-clouds back" filter="url(#cloudBlur)">
          {[[700, 560, 260, 46], [980, 520, 220, 40], [1280, 560, 280, 50], [420, 600, 240, 44], [1500, 610, 220, 40]].map(([x, y, rx, ry]) => (
            <g key={`${x}-${y}`} fill="url(#cloudLit)">
              <ellipse cx={x} cy={y} rx={rx} ry={ry} />
              <ellipse cx={x! - rx! * 0.4} cy={y! - ry! * 0.7} rx={rx! * 0.45} ry={ry! * 0.9} />
              <ellipse cx={x! + rx! * 0.25} cy={y! - ry! * 0.9} rx={rx! * 0.5} ry={ry} />
            </g>
          ))}
        </g>

        {/* Santa y los renos cruzando el cielo */}
        <g className="scene-flight">
          <g className="scene-bob">
            <g className="scene-trail">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <circle key={i} cx={-20 - i * 34} cy={48 + Math.sin(i) * 8} r={4 - i * 0.4} fill="#ffe7a3" style={{ animationDelay: `${i * 0.12}s` }} />
              ))}
            </g>
            <path d="M190 -33 C260 -40 330 -30 360 -48 C430 -60 480 -44 520 -56 C580 -70 640 -58 676 -64" stroke="#e9b949" strokeWidth="2" fill="none" opacity="0.9" />
            <Sleigh />
            <Reindeer x={330} y={-20} delay={0} />
            <Reindeer x={450} y={-40} delay={0.18} />
            <Reindeer x={570} y={-30} delay={0.06} />
            <Reindeer x={690} y={-52} delay={0.24} />
          </g>
        </g>

        {/* nubes delante, más oscuras */}
        <g className="scene-clouds front" filter="url(#cloudBlur)" fill="#20384f" opacity="0.85">
          {[[200, 650, 300, 50], [820, 660, 340, 54], [1420, 650, 320, 52]].map(([x, y, rx, ry]) => (
            <g key={`${x}-${y}`}>
              <ellipse cx={x} cy={y} rx={rx} ry={ry} />
              <ellipse cx={x! + rx! * 0.3} cy={y! - ry! * 0.8} rx={rx! * 0.45} ry={ry} />
            </g>
          ))}
        </g>

        {/* colinas y pueblo nevado */}
        <path d="M0 690 C220 610 420 660 640 620 C860 580 1100 650 1300 600 C1450 565 1540 600 1600 590 V900 H0 Z" fill="#103a3d" />
        <g fill="#0b2c30">
          {[120, 300, 520, 760, 980, 1210, 1420].map((x, i) => (
            <g key={x} transform={`translate(${x} ${640 + (i % 2) * 18})`}>
              <rect x="-26" y="-34" width="52" height="40" />
              <path d="M-34 -32 L0 -62 L34 -32 Z" />
              <rect x="-14" y="-24" width="10" height="10" fill="#f6c76b" className="scene-window" style={{ animationDelay: `${i * 0.7}s` }} />
              <rect x="6" y="-24" width="10" height="10" fill="#f6c76b" opacity="0.8" />
            </g>
          ))}
        </g>
        <path d="M0 760 C260 700 520 740 800 715 C1080 690 1320 740 1600 705 V900 H0 Z" fill="#e9f1ee" />
        <path d="M0 820 C300 780 640 810 960 790 C1240 772 1440 800 1600 785 V900 H0 Z" fill="#ffffff" />
        <g>
          {[60, 230, 420, 1180, 1360, 1530].map((x, i) => (
            <g key={x} transform={`translate(${x} ${745 + (i % 3) * 14}) scale(${0.8 + (i % 2) * 0.35})`}>
              <path d="M0 -110 L34 -40 L18 -40 L44 6 L-44 6 L-18 -40 L-34 -40 Z" fill="#0f4b3c" />
              <path d="M0 -110 L14 -82 L-14 -82 Z M-26 -44 L26 -44 L18 -38 L-18 -38 Z" fill="#ffffff" opacity="0.9" />
              <rect x="-6" y="6" width="12" height="14" fill="#5c3a26" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
