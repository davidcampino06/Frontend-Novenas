import type { Avatar } from '../../api/types'
import AvatarImage from './AvatarImage'
import { initials } from '../../utils/names'

/** Gorro de Navidad dibujado encima del avatar. */
function SantaHat() {
  return (
    <svg className="santa-hat" viewBox="0 0 100 70" aria-hidden="true">
      <path d="M14 52 C20 20 52 2 80 14 C88 18 92 30 90 40 L84 38 C80 26 66 22 56 30 C46 38 40 48 38 56 Z" fill="#d63b4a" />
      <circle cx="88" cy="42" r="9" fill="#fbf7ef" />
      <rect x="6" y="48" width="64" height="16" rx="8" fill="#fbf7ef" transform="rotate(-8 38 56)" />
    </svg>
  )
}

type UserAvatarProps = { name: string; avatar: Avatar | null | undefined; size?: number; className?: string }

/** Avatar del usuario: su personaje si lo creó, o sus iniciales. */
export default function UserAvatar({ name, avatar, size = 40, className = '' }: UserAvatarProps) {
  return (
    <span className={`user-avatar ${className}`} style={{ width: size, height: size, fontSize: size * 0.34 }}>
      {avatar ? <AvatarImage avatar={avatar} fallback={<span className="user-avatar-initials">{initials(name)}</span>} /> : <span className="user-avatar-initials">{initials(name)}</span>}
      {avatar?.hat && <SantaHat />}
    </span>
  )
}
