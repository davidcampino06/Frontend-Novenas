import { useEffect, useState } from 'react'

/**
 * Fondo fijo de la app: Polo Norte de hielo (SVG propio).
 * Cielo con aurora y estrellas, glaciares facetados, lago congelado con grietas,
 * cristales de hielo, iglú y el poste de "Polo Norte". Tonos oscuros para que el texto resalte.
 */

const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}
const stars = Array.from({ length: 90 }, (_, i) => ({ x: rand(i + 1) * 1600, y: rand(i + 50) * 420, r: rand(i + 99) * 1.5 + 0.4, d: rand(i + 7) * 4 }))
const glints = Array.from({ length: 26 }, (_, i) => ({ x: rand(i + 300) * 1600, y: 720 + rand(i + 400) * 160, d: rand(i + 500) * 5 }))

// Un glaciar facetado: cara iluminada, cara en sombra y cima nevada.
function Glacier({ x, w, h, flip = false }: { x: number; w: number; h: number; flip?: boolean }) {
  const base = 700
  const peak = x + (flip ? w * 0.62 : w * 0.38)
  const top = base - h
  const ridge = peak + (flip ? -w * 0.1 : w * 0.08)
  return (
    <g>
      <path d={`M${x} ${base} L${peak} ${top} L${x + w} ${base} Z`} fill="#2f6a86" />
      <path d={`M${x} ${base} L${peak} ${top} L${ridge} ${base} Z`} fill="#5d9fbb" />
      <path d={`M${peak} ${top} L${peak - w * 0.12} ${top + h * 0.22} L${peak - w * 0.04} ${top + h * 0.18} L${peak + w * 0.02} ${top + h * 0.28} L${peak + w * 0.1} ${top + h * 0.2} L${peak + w * 0.14} ${top + h * 0.24} Z`} fill="#dff3fa" />
      <path d={`M${peak} ${top} L${ridge} ${base}`} stroke="#b8e4f2" strokeWidth="2" opacity="0.5" />
    </g>
  )
}

function Crystal({ x, y, s, tilt = 0 }: { x: number; y: number; s: number; tilt?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
      <path d="M0 0 L-18 -60 L0 -140 L18 -60 Z" fill="#7fc3da" opacity="0.9" />
      <path d="M0 0 L0 -140 L18 -60 Z" fill="#c8ecf7" opacity="0.9" />
      <path d="M-26 0 L-40 -40 L-30 -86 L-16 -40 Z" fill="#4f98b3" opacity="0.85" />
      <path d="M24 0 L34 -36 L46 -70 L40 -30 Z" fill="#a6dcee" opacity="0.85" />
    </g>
  )
}

// En pantallas más altas que anchas (celular) el paisaje se muestra completo como franja inferior.
const TALL = '(max-aspect-ratio: 4/3)'

export default function NorthPoleBackdrop() {
  const [tall, setTall] = useState(() => window.matchMedia(TALL).matches)
  useEffect(() => {
    const query = window.matchMedia(TALL)
    const onChange = () => setTall(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return (
    <div className="northpole" aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio={tall ? 'xMidYMax meet' : 'xMidYMax slice'}>
        <defs>
          <linearGradient id="np-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#030a18" />
            <stop offset="0.55" stopColor="#081d36" />
            <stop offset="1" stopColor="#0f3a55" />
          </linearGradient>
          <linearGradient id="np-aurora" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5fe0c8" stopOpacity="0" />
            <stop offset="0.45" stopColor="#5fe0c8" stopOpacity="0.5" />
            <stop offset="0.75" stopColor="#7c8bf0" stopOpacity="0.25" />
            <stop offset="1" stopColor="#7c8bf0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="np-lake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#24607c" />
            <stop offset="0.35" stopColor="#3c86a3" />
            <stop offset="1" stopColor="#173f56" />
          </linearGradient>
          <linearGradient id="np-reflect" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5fe0c8" stopOpacity="0.28" />
            <stop offset="1" stopColor="#5fe0c8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="np-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b9dfec" />
            <stop offset="1" stopColor="#6fa6bb" />
          </linearGradient>
          <radialGradient id="np-moon" cx="0.4" cy="0.4" r="0.7">
            <stop offset="0" stopColor="#fbfdff" />
            <stop offset="1" stopColor="#cfe3ec" />
          </radialGradient>
          <radialGradient id="np-moonglow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#d8f3fb" stopOpacity="0.32" />
            <stop offset="1" stopColor="#d8f3fb" stopOpacity="0" />
          </radialGradient>
          <filter id="np-blur"><feGaussianBlur stdDeviation="26" /></filter>
          <pattern id="np-stripes" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
            <rect width="14" height="14" fill="#fbf7ef" />
            <rect width="7" height="14" fill="#d63b4a" />
          </pattern>
        </defs>

        <rect width="1600" height="900" fill="url(#np-sky)" />

        <g className="np-aurora" filter="url(#np-blur)">
          <path d="M-100 220 C200 90 420 260 700 150 C960 50 1160 210 1420 120 C1560 70 1660 110 1720 90 L1720 230 C1560 260 1380 330 1160 300 C900 260 760 340 520 320 C280 300 120 360 -100 330 Z" fill="url(#np-aurora)" />
          <path d="M200 120 C420 40 620 170 860 90 C1060 30 1260 140 1500 60 L1500 140 C1260 210 1080 160 880 200 C640 250 440 170 200 220 Z" fill="url(#np-aurora)" opacity="0.6" />
        </g>

        {stars.map((star, i) => <circle key={i} className="np-star" cx={star.x} cy={star.y} r={star.r} fill="#fff" style={{ animationDelay: `${star.d}s` }} />)}

        <circle cx="1310" cy="140" r="150" fill="url(#np-moonglow)" />
        <circle cx="1310" cy="140" r="50" fill="url(#np-moon)" />

        {/* glaciares */}
        <g opacity="0.92">
          <Glacier x={-60} w={420} h={280} />
          <Glacier x={260} w={360} h={200} flip />
          <Glacier x={560} w={480} h={250} />
          <Glacier x={960} w={380} h={300} flip />
          <Glacier x={1260} w={420} h={230} />
        </g>

        {/* lago congelado con reflejo de la aurora y grietas */}
        <rect x="0" y="700" width="1600" height="200" fill="url(#np-lake)" />
        <rect x="0" y="700" width="1600" height="120" fill="url(#np-reflect)" className="np-reflect" />
        <path d="M120 760 L260 790 L330 770 L480 820 M700 740 L820 780 L760 830 L900 870 M1100 760 L1220 800 L1180 840 M1300 730 L1420 770 L1560 760" stroke="#d8f3fb" strokeWidth="2" fill="none" opacity="0.4" />
        {glints.map((glint, i) => <path key={i} className="np-glint" d={`M${glint.x} ${glint.y - 6} L${glint.x + 2} ${glint.y} L${glint.x} ${glint.y + 6} L${glint.x - 2} ${glint.y} Z M${glint.x - 6} ${glint.y} L${glint.x + 6} ${glint.y}`} stroke="#fff" strokeWidth="1" fill="#fff" style={{ animationDelay: `${glint.d}s` }} />)}

        {/* iglú y poste */}
        <g transform="translate(470 712)">
          <path d="M-90 0 A90 80 0 0 1 90 0 Z" fill="#d6edf5" />
          <path d="M-90 0 A90 80 0 0 1 90 0" fill="none" stroke="#9cc9d9" strokeWidth="3" />
          <path d="M-84 -28 H84 M-66 -52 H66 M-36 -72 H36 M-40 0 V-28 M10 0 V-28 M60 0 V-28 M-20 -28 V-52 M30 -28 V-52 M0 -52 V-72" stroke="#9cc9d9" strokeWidth="2.5" />
          <path d="M60 0 V-26 A24 24 0 0 1 108 -26 V0 Z" fill="#d6edf5" stroke="#9cc9d9" strokeWidth="3" />
          <path d="M70 0 V-22 A14 14 0 0 1 98 -22 V0 Z" fill="#0b2236" />
          <rect x="74" y="-18" width="20" height="18" fill="#f2a33a" opacity="0.6" className="np-window" />
        </g>
        <g transform="translate(1150 716)">
          <rect x="-8" y="-170" width="16" height="170" fill="url(#np-stripes)" />
          <circle cx="0" cy="-178" r="13" fill="#eab84e" />
          <g transform="rotate(-6 0 -120)">
            <rect x="8" y="-140" width="132" height="34" rx="6" fill="#123b55" stroke="#9fd8ea" strokeWidth="2" />
            <text x="74" y="-117" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="18" fill="#eaf8fd" letterSpacing="1">POLO NORTE</text>
          </g>
        </g>

        {/* cristales de hielo en el frente */}
        <Crystal x={70} y={900} s={1.2} tilt={-8} />
        <Crystal x={190} y={900} s={0.8} tilt={6} />
        <Crystal x={1440} y={900} s={1.1} tilt={8} />
        <Crystal x={1550} y={900} s={0.85} tilt={-6} />

        {/* hielo del frente */}
        <path d="M0 850 C300 826 620 846 960 834 C1240 824 1450 840 1600 832 V900 H0 Z" fill="url(#np-front)" opacity="0.85" />
      </svg>
      <div className="northpole-shade" />
    </div>
  )
}
