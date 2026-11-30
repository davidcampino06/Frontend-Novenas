import type { Avatar } from '../../api/types'

/**
 * Avatares estilo juego, dibujados en SVG (diseño propio):
 * personaje + color + ojos + boca + accesorio navideño + fondo.
 */

const shade = (hex: string, amount: number) => {
  const n = parseInt(hex, 16)
  const clamp = (v: number) => Math.max(0, Math.min(255, v))
  const r = clamp((n >> 16) + amount)
  const g = clamp(((n >> 8) & 255) + amount)
  const b = clamp((n & 255) + amount)
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}

function Body({ body, color }: Pick<Avatar, 'body' | 'color'>) {
  const main = `#${color}`
  const dark = shade(color, -40)
  const light = shade(color, 60)
  switch (body) {
    case 'bear':
      return (
        <g>
          <circle cx="52" cy="64" r="22" fill={main} /><circle cx="148" cy="64" r="22" fill={main} />
          <circle cx="52" cy="64" r="11" fill={light} /><circle cx="148" cy="64" r="11" fill={light} />
          <circle cx="100" cy="112" r="64" fill={main} />
          <ellipse cx="100" cy="138" rx="30" ry="21" fill={light} />
          <ellipse cx="100" cy="126" rx="9" ry="6" fill="#2b1d12" />
        </g>
      )
    case 'cat':
      return (
        <g>
          <path d="M44 86 L50 30 L90 58 Z" fill={main} /><path d="M156 86 L150 30 L110 58 Z" fill={main} />
          <path d="M54 74 L57 44 L80 60 Z" fill="#f7a8b8" /><path d="M146 74 L143 44 L120 60 Z" fill="#f7a8b8" />
          <ellipse cx="100" cy="114" rx="66" ry="60" fill={main} />
          <path d="M94 126 L106 126 L100 133 Z" fill="#f08a9e" />
          <path d="M44 128 L74 132 M44 140 L74 138 M156 128 L126 132 M156 140 L126 138" stroke={dark} strokeWidth="3" strokeLinecap="round" />
        </g>
      )
    case 'bunny':
      return (
        <g>
          <rect x="62" y="6" width="28" height="84" rx="14" fill={main} transform="rotate(-8 76 48)" />
          <rect x="110" y="6" width="28" height="84" rx="14" fill={main} transform="rotate(8 124 48)" />
          <rect x="70" y="18" width="12" height="60" rx="6" fill="#f7a8b8" transform="rotate(-8 76 48)" />
          <rect x="118" y="18" width="12" height="60" rx="6" fill="#f7a8b8" transform="rotate(8 124 48)" />
          <circle cx="100" cy="118" r="60" fill={main} />
          <ellipse cx="100" cy="130" rx="7" ry="5" fill="#f08a9e" />
        </g>
      )
    case 'penguin':
      return (
        <g>
          <ellipse cx="100" cy="112" rx="66" ry="66" fill={dark} />
          <path d="M100 74 C70 60 44 84 50 120 C56 160 84 172 100 172 C116 172 144 160 150 120 C156 84 130 60 100 74 Z" fill="#fbf7ef" />
          <path d="M88 128 L112 128 L100 142 Z" fill="#f2a33a" />
        </g>
      )
    case 'monster':
      return (
        <g>
          <path d="M56 70 C44 52 46 34 58 24 C58 42 66 52 76 60 Z" fill="#fbf7ef" />
          <path d="M144 70 C156 52 154 34 142 24 C142 42 134 52 124 60 Z" fill="#fbf7ef" />
          <path d="M36 120 C36 70 64 50 100 50 C136 50 164 70 164 120 C164 160 140 178 100 178 C60 178 36 160 36 120 Z" fill={main} />
          <circle cx="62" cy="152" r="6" fill={dark} opacity="0.5" /><circle cx="140" cy="88" r="8" fill={dark} opacity="0.5" /><circle cx="150" cy="140" r="5" fill={dark} opacity="0.5" />
        </g>
      )
    default:
      return (
        <g>
          <path d="M100 46 C150 46 166 86 166 118 C166 158 140 178 100 178 C60 178 34 158 34 118 C34 86 50 46 100 46 Z" fill={main} />
          <ellipse cx="72" cy="80" rx="16" ry="10" fill="#fff" opacity="0.35" transform="rotate(-30 72 80)" />
        </g>
      )
  }
}

function Eyes({ variant }: { variant: number }) {
  const L = 78
  const R = 122
  const Y = 106
  const glint = (x: number) => <circle cx={x + 3} cy={Y - 3} r="2.6" fill="#fff" />
  switch (variant) {
    case 1:
      return <g>{[L, R].map((x) => <g key={x}><circle cx={x} cy={Y} r="14" fill="#fff" /><circle cx={x + 2} cy={Y + 1} r="8" fill="#1d120c" />{glint(x + 2)}</g>)}</g>
    case 2:
      return <path d={`M${L - 10} ${Y + 4} Q${L} ${Y - 8} ${L + 10} ${Y + 4} M${R - 10} ${Y + 4} Q${R} ${Y - 8} ${R + 10} ${Y + 4}`} stroke="#1d120c" strokeWidth="5" fill="none" strokeLinecap="round" />
    case 3:
      return <g><circle cx={L} cy={Y} r="7" fill="#1d120c" />{glint(L)}<path d={`M${R - 10} ${Y + 2} Q${R} ${Y - 8} ${R + 10} ${Y + 2}`} stroke="#1d120c" strokeWidth="5" fill="none" strokeLinecap="round" /></g>
    case 4:
      return <g>{[L, R].map((x) => <g key={x}><circle cx={x} cy={Y + 2} r="8" fill="#1d120c" /><rect x={x - 11} y={Y - 10} width="22" height="11" fill="currentColor" /><path d={`M${x - 11} ${Y + 1} H${x + 11}`} stroke="#1d120c" strokeWidth="3" strokeLinecap="round" /></g>)}</g>
    case 5:
      return <g>{[L, R].map((x) => <path key={x} d={`M${x} ${Y - 12} L${x + 4} ${Y - 3} L${x + 13} ${Y - 2} L${x + 6} ${Y + 4} L${x + 8} ${Y + 13} L${x} ${Y + 8} L${x - 8} ${Y + 13} L${x - 6} ${Y + 4} L${x - 13} ${Y - 2} L${x - 4} ${Y - 3} Z`} fill="#eab84e" stroke="#b98a2a" strokeWidth="1.5" />)}</g>
    default:
      return <g>{[L, R].map((x) => <g key={x}><circle cx={x} cy={Y} r="8" fill="#1d120c" />{glint(x)}</g>)}</g>
  }
}

function Mouth({ variant }: { variant: number }) {
  const Y = 146
  switch (variant) {
    case 1:
      return <g><path d={`M80 ${Y - 6} Q100 ${Y - 6} 120 ${Y - 6} Q118 ${Y + 18} 100 ${Y + 18} Q82 ${Y + 18} 80 ${Y - 6} Z`} fill="#5a1520" /><ellipse cx="100" cy={Y + 10} rx="10" ry="6" fill="#f07a8a" /></g>
    case 2:
      return <g><path d={`M82 ${Y - 4} Q100 ${Y + 8} 118 ${Y - 4}`} stroke="#1d120c" strokeWidth="5" fill="none" strokeLinecap="round" /><path d={`M96 ${Y + 2} h10 v8 a5 5 0 0 1 -10 0 Z`} fill="#f07a8a" /></g>
    case 3:
      return <ellipse cx="100" cy={Y} rx="9" ry="11" fill="#5a1520" />
    case 4:
      return <g><path d={`M78 ${Y - 6} H122 Q120 ${Y + 14} 100 ${Y + 14} Q80 ${Y + 14} 78 ${Y - 6} Z`} fill="#5a1520" /><rect x="80" y={Y - 6} width="40" height="7" fill="#fff" /></g>
    case 5:
      return <path d={`M84 ${Y - 4} Q92 ${Y + 6} 100 ${Y - 3} Q108 ${Y + 6} 116 ${Y - 4}`} stroke="#1d120c" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    default:
      return <path d={`M80 ${Y - 6} Q100 ${Y + 14} 120 ${Y - 6}`} stroke="#1d120c" strokeWidth="5" fill="none" strokeLinecap="round" />
  }
}

function Accessory({ acc }: Pick<Avatar, 'acc'>) {
  switch (acc) {
    case 'santa':
      return (
        <g>
          <path d="M40 66 C52 20 110 0 150 26 C164 36 170 54 166 66 L156 62 C150 44 132 36 116 44 C98 52 86 64 82 72 Z" fill="#d63b4a" />
          <circle cx="166" cy="66" r="13" fill="#fbf7ef" />
          <rect x="30" y="58" width="124" height="24" rx="12" fill="#fbf7ef" transform="rotate(-6 92 70)" />
        </g>
      )
    case 'reindeer':
      return (
        <g stroke="#8a5a3c" strokeWidth="8" strokeLinecap="round" fill="none">
          <path d="M66 58 C58 38 44 30 34 14 M58 40 C46 40 38 34 30 28 M134 58 C142 38 156 30 166 14 M142 40 C154 40 162 34 170 28" />
        </g>
      )
    case 'elf':
      return (
        <g>
          <path d="M42 70 C60 30 100 10 176 24 C150 34 136 48 152 70 Z" fill="#2f8a63" />
          <circle cx="178" cy="24" r="9" fill="#eab84e" />
          <rect x="36" y="60" width="122" height="18" rx="9" fill="#d63b4a" transform="rotate(-4 97 69)" />
        </g>
      )
    case 'crown':
      return (
        <g>
          <path d="M56 66 L60 26 L80 46 L100 18 L120 46 L140 26 L144 66 Z" fill="#eab84e" stroke="#b98a2a" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="100" cy="50" r="6" fill="#d63b4a" /><circle cx="76" cy="56" r="4" fill="#8fd3e8" /><circle cx="124" cy="56" r="4" fill="#8fd3e8" />
        </g>
      )
    case 'scarf':
      return (
        <g>
          <path d="M44 162 C70 178 130 178 156 162 L160 182 C130 198 70 198 40 182 Z" fill="#d63b4a" />
          <path d="M60 170 l6 20 M84 176 l4 20 M112 176 l-2 20 M136 172 l-6 20" stroke="#fbf7ef" strokeWidth="6" />
          <rect x="128" y="176" width="22" height="26" rx="5" fill="#d63b4a" />
        </g>
      )
    case 'glasses':
      return (
        <g fill="rgba(143,211,232,0.25)" stroke="#1d120c" strokeWidth="5">
          <circle cx="78" cy="106" r="19" /><circle cx="122" cy="106" r="19" />
          <path d="M97 104 Q100 98 103 104" fill="none" />
        </g>
      )
    case 'headphones':
      return (
        <g>
          <path d="M40 112 C40 50 160 50 160 112" stroke="#1d2a33" strokeWidth="10" fill="none" />
          <rect x="26" y="96" width="24" height="40" rx="10" fill="#d63b4a" /><rect x="150" y="96" width="24" height="40" rx="10" fill="#d63b4a" />
        </g>
      )
    default:
      return null
  }
}

export default function AvatarSvg({ avatar, title }: { avatar: Avatar; title?: string }) {
  return (
    <svg viewBox="0 0 200 200" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} style={{ color: `#${avatar.color}` }}>
      <circle cx="100" cy="100" r="100" fill={`#${avatar.bg}`} />
      <g>
        <Body body={avatar.body} color={avatar.color} />
        <circle cx="62" cy="134" r="9" fill="#f08a9e" opacity={avatar.body === 'penguin' ? 0.45 : 0.55} />
        <circle cx="138" cy="134" r="9" fill="#f08a9e" opacity={avatar.body === 'penguin' ? 0.45 : 0.55} />
        <Eyes variant={avatar.eyes} />
        <Mouth variant={avatar.mouth} />
        <Accessory acc={avatar.acc} />
      </g>
    </svg>
  )
}
