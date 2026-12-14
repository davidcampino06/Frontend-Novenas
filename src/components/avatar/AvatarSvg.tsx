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
    case 'panda':
      return (
        <g>
          <circle cx="50" cy="62" r="22" fill="#1d1d24" /><circle cx="150" cy="62" r="22" fill="#1d1d24" />
          <circle cx="100" cy="112" r="64" fill="#fbf7ef" />
          <ellipse cx="76" cy="108" rx="18" ry="22" fill="#1d1d24" transform="rotate(-20 76 108)" />
          <ellipse cx="124" cy="108" rx="18" ry="22" fill="#1d1d24" transform="rotate(20 124 108)" />
          <ellipse cx="100" cy="128" rx="9" ry="6" fill="#1d1d24" />
        </g>
      )
    case 'fox':
      return (
        <g>
          <path d="M40 90 L46 26 L90 60 Z" fill={main} /><path d="M160 90 L154 26 L110 60 Z" fill={main} />
          <path d="M50 76 L53 42 L78 60 Z" fill="#2b1d12" /><path d="M150 76 L147 42 L122 60 Z" fill="#2b1d12" />
          <path d="M34 110 C34 72 64 54 100 54 C136 54 166 72 166 110 C166 150 130 176 100 178 C70 176 34 150 34 110 Z" fill={main} />
          <path d="M100 178 C80 176 60 164 54 146 C70 148 86 142 100 130 C114 142 130 148 146 146 C140 164 120 176 100 178 Z" fill="#fbf7ef" />
          <ellipse cx="100" cy="132" rx="8" ry="6" fill="#2b1d12" />
        </g>
      )
    case 'dog':
      return (
        <g>
          <circle cx="100" cy="112" r="62" fill={main} />
          <path d="M44 70 C24 80 22 126 38 140 C52 130 58 98 58 78 Z" fill={dark} />
          <path d="M156 70 C176 80 178 126 162 140 C148 130 142 98 142 78 Z" fill={dark} />
          <ellipse cx="124" cy="96" rx="20" ry="18" fill={light} opacity="0.7" />
          <ellipse cx="100" cy="140" rx="28" ry="20" fill={light} />
          <ellipse cx="100" cy="128" rx="11" ry="8" fill="#2b1d12" />
        </g>
      )
    case 'owl':
      return (
        <g>
          <path d="M50 70 L44 34 L76 56 Z M150 70 L156 34 L124 56 Z" fill={dark} />
          <ellipse cx="100" cy="114" rx="62" ry="64" fill={main} />
          <circle cx="78" cy="106" r="24" fill="#fbf7ef" /><circle cx="122" cy="106" r="24" fill="#fbf7ef" />
          <path d="M92 124 L108 124 L100 138 Z" fill="#f2a33a" />
          <path d="M70 160 q6 -8 12 0 M94 164 q6 -8 12 0 M118 160 q6 -8 12 0" stroke={light} strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      )
    case 'snowman':
      return (
        <g>
          <circle cx="100" cy="112" r="64" fill="#fbf7ef" />
          <ellipse cx="80" cy="84" rx="16" ry="10" fill="#fff" transform="rotate(-30 80 84)" />
          <path d="M100 124 L140 132 L100 134 Z" fill="#f2a33a" />
        </g>
      )
    case 'robot':
      return (
        <g>
          <line x1="100" y1="50" x2="100" y2="28" stroke="#9aa6ad" strokeWidth="6" />
          <circle cx="100" cy="24" r="9" fill="#d63b4a" />
          <rect x="36" y="52" width="128" height="124" rx="30" fill={main} />
          <rect x="24" y="96" width="16" height="36" rx="6" fill={dark} /><rect x="160" y="96" width="16" height="36" rx="6" fill={dark} />
          <rect x="52" y="80" width="96" height="54" rx="18" fill="#d8f0f7" stroke="#1d2a33" strokeWidth="5" />
        </g>
      )
    case 'deer':
      return (
        <g>
          <g stroke="#8a5a3c" strokeWidth="8" strokeLinecap="round" fill="none">
            <path d="M70 62 C62 40 50 32 40 16 M62 44 C50 44 42 38 34 32 M130 62 C138 40 150 32 160 16 M138 44 C150 44 158 38 166 32" />
          </g>
          <ellipse cx="46" cy="84" rx="18" ry="10" fill={dark} transform="rotate(-25 46 84)" />
          <ellipse cx="154" cy="84" rx="18" ry="10" fill={dark} transform="rotate(25 154 84)" />
          <ellipse cx="100" cy="114" rx="60" ry="62" fill={main} />
          <ellipse cx="100" cy="146" rx="32" ry="22" fill={light} />
          <circle cx="100" cy="132" r="12" fill="#e23d3d" /><circle cx="96" cy="128" r="3.5" fill="#fff" opacity="0.8" />
        </g>
      )
    case 'gingerbread':
      return (
        <g>
          <circle cx="100" cy="112" r="64" fill={main} />
          <circle cx="100" cy="112" r="56" fill="none" stroke="#fbf7ef" strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" />
          <circle cx="56" cy="80" r="5" fill="#fbf7ef" /><circle cx="144" cy="80" r="5" fill="#fbf7ef" />
          <circle cx="100" cy="170" r="6" fill="#d63b4a" />
        </g>
      )
    case 'polar':
      return (
        <g>
          <circle cx="54" cy="64" r="20" fill="#f4f6f8" /><circle cx="146" cy="64" r="20" fill="#f4f6f8" />
          <circle cx="54" cy="64" r="9" fill="#dfe6ea" /><circle cx="146" cy="64" r="9" fill="#dfe6ea" />
          <circle cx="100" cy="112" r="64" fill="#f4f6f8" />
          <ellipse cx="100" cy="138" rx="30" ry="21" fill="#e4ebef" />
          <ellipse cx="100" cy="126" rx="9" ry="6" fill="#1d1d24" />
        </g>
      )
    case 'alien':
      return (
        <g>
          <line x1="76" y1="56" x2="62" y2="22" stroke={dark} strokeWidth="5" strokeLinecap="round" /><circle cx="61" cy="19" r="8" fill={light} />
          <line x1="124" y1="56" x2="138" y2="22" stroke={dark} strokeWidth="5" strokeLinecap="round" /><circle cx="139" cy="19" r="8" fill={light} />
          <path d="M100 48 C150 48 170 84 164 116 C158 150 130 178 100 178 C70 178 42 150 36 116 C30 84 50 48 100 48 Z" fill={main} />
          <circle cx="72" cy="78" r="5" fill={dark} opacity="0.4" /><circle cx="134" cy="72" r="4" fill={dark} opacity="0.4" />
        </g>
      )
    case 'unicorn':
      return (
        <g>
          <path d="M92 52 L100 6 L108 52 Z" fill="#eab84e" stroke="#b98a2a" strokeWidth="2" />
          <path d="M94 40 L106 34 M95 28 L105 22" stroke="#b98a2a" strokeWidth="2.5" />
          <path d="M52 72 L58 40 L80 60 Z M148 72 L142 40 L120 60 Z" fill={main} />
          <path d="M40 90 C26 70 34 46 58 46 C50 60 56 70 64 76 Z" fill="#f28cb1" />
          <path d="M44 120 C30 104 30 84 42 72 C44 88 54 98 62 104 Z" fill="#9b6bd6" />
          <ellipse cx="100" cy="114" rx="62" ry="62" fill={main} />
          <ellipse cx="100" cy="150" rx="30" ry="18" fill={light} />
          <ellipse cx="90" cy="150" rx="4" ry="3" fill={dark} /><ellipse cx="110" cy="150" rx="4" ry="3" fill={dark} />
        </g>
      )
    case 'dino':
      return (
        <g>
          <path d="M60 62 L70 34 L82 54 L94 26 L106 50 L120 28 L128 56 L142 38 L146 66 Z" fill={dark} />
          <ellipse cx="100" cy="114" rx="66" ry="62" fill={main} />
          <ellipse cx="100" cy="150" rx="40" ry="22" fill={light} />
          <circle cx="88" cy="142" r="3" fill={dark} /><circle cx="112" cy="142" r="3" fill={dark} />
          <circle cx="64" cy="86" r="6" fill={dark} opacity="0.35" /><circle cx="142" cy="92" r="5" fill={dark} opacity="0.35" />
        </g>
      )
    case 'koala':
      return (
        <g>
          <circle cx="44" cy="80" r="30" fill={main} /><circle cx="156" cy="80" r="30" fill={main} />
          <circle cx="44" cy="80" r="17" fill={light} /><circle cx="156" cy="80" r="17" fill={light} />
          <circle cx="100" cy="114" r="62" fill={main} />
          <ellipse cx="100" cy="130" rx="14" ry="18" fill="#2b2b33" />
        </g>
      )
    case 'lion':
      return (
        <g>
          {Array.from({ length: 14 }, (_, i) => {
            const angle = (i / 14) * Math.PI * 2
            return <circle key={i} cx={100 + Math.cos(angle) * 66} cy={112 + Math.sin(angle) * 66} r="22" fill={dark} />
          })}
          <circle cx="100" cy="112" r="66" fill={dark} />
          <circle cx="62" cy="64" r="13" fill={main} /><circle cx="138" cy="64" r="13" fill={main} />
          <circle cx="100" cy="114" r="54" fill={main} />
          <ellipse cx="100" cy="140" rx="24" ry="16" fill={light} />
          <path d="M92 128 L108 128 L100 137 Z" fill="#5a2a1a" />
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
    case 6:
      return <g>{[L, R].map((x) => <path key={x} d={`M${x} ${Y + 10} C${x - 16} ${Y - 2} ${x - 8} ${Y - 14} ${x} ${Y - 5} C${x + 8} ${Y - 14} ${x + 16} ${Y - 2} ${x} ${Y + 10} Z`} fill="#e23d58" />)}</g>
    case 7:
      return <g>{[L, R].map((x) => <g key={x}><circle cx={x} cy={Y} r="9" fill="#1d120c" />{glint(x)}<path d={`M${x - 10} ${Y - 8} l-5 -6 M${x - 4} ${Y - 11} l-2 -7 M${x + 3} ${Y - 11} l1 -7`} stroke="#1d120c" strokeWidth="3" strokeLinecap="round" /></g>)}</g>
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
    case 6:
      return <g><path d={`M80 ${Y - 6} Q100 ${Y + 14} 120 ${Y - 6}`} stroke="#1d120c" strokeWidth="5" fill="none" strokeLinecap="round" /><path d={`M88 ${Y - 1} l4 9 l4 -7 Z M104 ${Y - 1} l4 7 l4 -9 Z`} fill="#fff" /></g>
    case 7:
      return <g><path d={`M84 ${Y} Q100 ${Y + 6} 116 ${Y - 6}`} stroke="#1d120c" strokeWidth="5" fill="none" strokeLinecap="round" /><circle cx="122" cy={Y - 8} r="4" fill="#8fd3e8" /></g>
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
    case 'beanie':
      return (
        <g>
          <path d="M40 76 C40 30 160 30 160 76 Z" fill="#4aa3d8" />
          <path d="M60 50 L60 74 M80 40 L80 74 M100 37 L100 74 M120 40 L120 74 M140 50 L140 74" stroke="#2f7fb0" strokeWidth="5" />
          <rect x="34" y="66" width="132" height="20" rx="10" fill="#fbf7ef" />
          <circle cx="100" cy="28" r="14" fill="#fbf7ef" />
        </g>
      )
    case 'bow':
      return (
        <g transform="translate(138 52) rotate(18)">
          <path d="M0 0 L-30 -18 L-30 18 Z M0 0 L30 -18 L30 18 Z" fill="#d63b4a" />
          <circle cx="0" cy="0" r="8" fill="#a8202f" />
        </g>
      )
    case 'halo':
      return <ellipse cx="100" cy="34" rx="44" ry="11" fill="none" stroke="#eab84e" strokeWidth="7" className="halo" />
    case 'sunglasses':
      return (
        <g>
          <path d="M54 96 H146 V104 C146 122 132 128 122 128 C110 128 104 118 102 108 H98 C96 118 90 128 78 128 C68 128 54 122 54 104 Z" fill="#111" />
          <path d="M62 102 l12 -4" stroke="#fff" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
        </g>
      )
    case 'mustache':
      return <path d="M100 136 C92 126 76 126 66 136 C74 134 82 140 90 142 C96 143 100 140 100 138 C100 140 104 143 110 142 C118 140 126 134 134 136 C124 126 108 126 100 136 Z" fill="#3a2418" />
    case 'earmuffs':
      return (
        <g>
          <path d="M40 104 C40 40 160 40 160 104" stroke="#d63b4a" strokeWidth="8" fill="none" />
          <circle cx="36" cy="112" r="20" fill="#fbf7ef" /><circle cx="164" cy="112" r="20" fill="#fbf7ef" />
        </g>
      )
    case 'mask':
      return <Mask />
    case 'hero':
      return <Mask />
    case 'wrestler':
      return (
        <g>
          <path fillRule="evenodd" d="M36 118 C36 64 64 46 100 46 C136 46 164 64 164 118 C164 150 150 166 136 172 L64 172 C50 166 36 150 36 118 Z M60 106 C62 92 76 88 94 96 C92 112 82 120 70 118 C62 116 59 112 60 106 Z M140 106 C138 92 124 88 106 96 C108 112 118 120 130 118 C138 116 141 112 140 106 Z M80 140 C90 132 110 132 120 140 C116 158 84 158 80 140 Z" fill="#9b2cc9" />
          <path d="M100 46 C92 64 92 80 100 92 C108 80 108 64 100 46 Z" fill="#eab84e" />
          <path d="M60 106 C62 92 76 88 94 96 C92 112 82 120 70 118 C62 116 59 112 60 106 Z M140 106 C138 92 124 88 106 96 C108 112 118 120 130 118 C138 116 141 112 140 106 Z M80 140 C90 132 110 132 120 140 C116 158 84 158 80 140 Z" fill="none" stroke="#eab84e" strokeWidth="4" />
        </g>
      )
    case 'astronaut':
      return (
        <g>
          <circle cx="100" cy="112" r="82" fill="rgba(200,230,245,0.18)" stroke="#e8eef2" strokeWidth="9" />
          <path d="M46 70 C58 50 76 40 94 38" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.7" />
          <rect x="60" y="182" width="80" height="16" rx="6" fill="#e8eef2" />
          <circle cx="160" cy="160" r="6" fill="#d63b4a" />
        </g>
      )
    case 'goggles':
      return (
        <g>
          <path d="M36 70 C60 58 140 58 164 70" stroke="#5a3a22" strokeWidth="9" fill="none" />
          <circle cx="76" cy="66" r="17" fill="#8fd3e8" stroke="#8a5a3c" strokeWidth="6" /><circle cx="124" cy="66" r="17" fill="#8fd3e8" stroke="#8a5a3c" strokeWidth="6" />
          <path d="M70 60 l8 -4 M118 60 l8 -4" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </g>
      )
    case 'candycane':
      return (
        <g transform="rotate(18 150 60)">
          <path d="M150 120 L150 44 C150 22 182 22 182 44" stroke="#fbf7ef" strokeWidth="13" fill="none" strokeLinecap="round" />
          <path d="M150 120 L150 44 C150 22 182 22 182 44" stroke="#d63b4a" strokeWidth="13" fill="none" strokeLinecap="round" strokeDasharray="9 9" />
        </g>
      )
    case 'star':
      return (
        <g className="halo">
          <path d="M100 4 L110 30 L138 31 L116 48 L124 75 L100 59 L76 75 L84 48 L62 31 L90 30 Z" fill="#eab84e" stroke="#b98a2a" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="100" cy="42" r="5" fill="#fff6d0" />
        </g>
      )
    case 'holly':
      return (
        <g>
          <path d="M44 70 C70 46 130 46 156 70" stroke="#2f8a63" strokeWidth="10" fill="none" strokeLinecap="round" />
          {[52, 74, 100, 126, 148].map((x, i) => (
            <g key={x} transform={`translate(${x} ${i === 2 ? 50 : i % 4 === 0 ? 66 : 56}) rotate(${(i - 2) * 18})`}>
              <path d="M0 -14 C8 -8 8 8 0 14 C-8 8 -8 -8 0 -14 Z" fill="#2f8a63" />
            </g>
          ))}
          <circle cx="88" cy="50" r="6" fill="#d63b4a" /><circle cx="100" cy="44" r="6" fill="#d63b4a" /><circle cx="112" cy="50" r="6" fill="#d63b4a" />
        </g>
      )
    case 'lights':
      return (
        <g>
          <path d="M34 78 C60 50 140 50 166 78" stroke="#2b3a33" strokeWidth="3" fill="none" />
          {[['46', '68', '#d63b4a'], ['66', '58', '#eab84e'], ['88', '53', '#4aa3d8'], ['112', '53', '#2f8a63'], ['134', '58', '#f28cb1'], ['154', '68', '#eab84e']].map(([x, y, c]) => (
            <g key={x}><rect x={Number(x) - 3} y={Number(y) - 3} width="6" height="6" fill="#2b3a33" /><ellipse cx={x} cy={Number(y) + 9} rx="6" ry="9" fill={c} /></g>
          ))}
        </g>
      )
    case 'gift':
      return (
        <g transform="rotate(-8 100 40)">
          <rect x="66" y="22" width="68" height="46" rx="6" fill="#d63b4a" />
          <rect x="94" y="22" width="12" height="46" fill="#eab84e" /><rect x="62" y="16" width="76" height="14" rx="4" fill="#b52a39" />
          <path d="M100 16 C84 0 70 6 82 16 Z M100 16 C116 0 130 6 118 16 Z" fill="#eab84e" />
        </g>
      )
    case 'treehat':
      return (
        <g>
          <path d="M100 0 L148 72 L52 72 Z" fill="#2f8a63" />
          <path d="M76 44 Q100 54 122 40 M64 62 Q100 74 136 58" stroke="#eab84e" strokeWidth="4" fill="none" />
          <circle cx="84" cy="34" r="4" fill="#d63b4a" /><circle cx="114" cy="52" r="4" fill="#4aa3d8" /><circle cx="94" cy="62" r="4" fill="#d63b4a" />
          <path d="M100 -6 L104 4 L114 4 L106 10 L109 20 L100 14 L91 20 L94 10 L86 4 L96 4 Z" fill="#eab84e" />
          <rect x="44" y="66" width="112" height="14" rx="7" fill="#fbf7ef" />
        </g>
      )
    case 'pirate':
      return (
        <g>
          <path d="M36 74 C40 30 160 30 164 74 C140 66 60 66 36 74 Z" fill="#1d1d24" />
          <path d="M44 74 C70 66 130 66 156 74" stroke="#eab84e" strokeWidth="4" fill="none" />
          <circle cx="100" cy="50" r="8" fill="#fbf7ef" />
          <path d="M58 92 L142 116" stroke="#1d1d24" strokeWidth="4" />
          <ellipse cx="122" cy="108" rx="17" ry="15" fill="#1d1d24" />
        </g>
      )
    case 'party':
      return (
        <g transform="rotate(14 120 40)">
          <path d="M120 0 L148 64 L92 64 Z" fill="#9b6bd6" />
          <path d="M112 18 L128 18 M104 36 L136 36 M98 52 L142 52" stroke="#eab84e" strokeWidth="5" strokeLinecap="round" />
          <circle cx="120" cy="0" r="8" fill="#f28cb1" />
        </g>
      )
    case 'cowboy':
      return (
        <g>
          <ellipse cx="100" cy="68" rx="84" ry="14" fill="#8a5a3c" />
          <path d="M60 68 C60 28 72 22 86 30 C94 34 106 34 114 30 C128 22 140 28 140 68 Z" fill="#a8703f" />
          <rect x="60" y="56" width="80" height="9" fill="#5a3a22" />
        </g>
      )
    case 'chef':
      return (
        <g>
          <rect x="62" y="48" width="76" height="24" rx="4" fill="#f4f6f8" stroke="#dfe6ea" strokeWidth="2" />
          <circle cx="72" cy="36" r="18" fill="#f4f6f8" /><circle cx="100" cy="26" r="22" fill="#f4f6f8" /><circle cx="128" cy="36" r="18" fill="#f4f6f8" />
        </g>
      )
    default:
      return null
  }
}

/** Antifaz de superhéroe (diseño propio), con huecos para los ojos. */
function Mask() {
  return (
    <path
      fillRule="evenodd"
      d="M40 100 C48 84 70 82 100 92 C130 82 152 84 160 100 C162 116 150 128 132 126 C118 124 108 118 100 114 C92 118 82 124 68 126 C50 128 38 116 40 100 Z M66 106 a12 10 0 1 0 24 0 a12 10 0 1 0 -24 0 Z M110 106 a12 10 0 1 0 24 0 a12 10 0 1 0 -24 0 Z"
      fill="#1d1d24"
    />
  )
}

/** Lo que va detrás de la cabeza: la capa de héroe (diseño propio, sin emblemas). */
function BackAccessory({ acc }: Pick<Avatar, 'acc'>) {
  if (acc !== 'cape' && acc !== 'hero') return null
  return (
    <g>
      <path d="M58 150 C40 168 26 186 18 200 L182 200 C174 186 160 168 142 150 Z" fill="#d63b4a" />
      <path d="M58 150 C52 170 50 186 50 200 M142 150 C148 170 150 186 150 200" stroke="#a8202f" strokeWidth="5" fill="none" />
    </g>
  )
}

export default function AvatarSvg({ avatar, title }: { avatar: Avatar; title?: string }) {
  return (
    <svg viewBox="0 0 200 200" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} style={{ color: `#${avatar.color}` }}>
      <defs><clipPath id={`clip-${avatar.body}-${avatar.acc}`}><circle cx="100" cy="100" r="100" /></clipPath></defs>
      <circle cx="100" cy="100" r="100" fill={`#${avatar.bg}`} />
      <g clipPath={`url(#clip-${avatar.body}-${avatar.acc})`}>
        <BackAccessory acc={avatar.acc} />
        <Body body={avatar.body} color={avatar.color} />
        <circle cx="62" cy="134" r="9" fill="#f08a9e" opacity={avatar.body === 'penguin' ? 0.45 : 0.55} />
        <circle cx="138" cy="134" r="9" fill="#f08a9e" opacity={avatar.body === 'penguin' ? 0.45 : 0.55} />
        {avatar.body === 'panda' && <><circle cx="78" cy="106" r="12" fill="#fff" /><circle cx="122" cy="106" r="12" fill="#fff" /></>}
        <Eyes variant={avatar.eyes} />
        <Mouth variant={avatar.mouth} />
        <Accessory acc={avatar.acc} />
        {avatar.acc === 'cape' || avatar.acc === 'hero' ? <circle cx="100" cy="176" r="8" fill="#eab84e" stroke="#b98a2a" strokeWidth="2" /> : null}
      </g>
    </svg>
  )
}
