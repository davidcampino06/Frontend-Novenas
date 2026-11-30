import type { Avatar } from '../../api/types'
import { initials } from '../../utils/names'
import AvatarSvg from '../avatar/AvatarSvg'
import { medalFor } from '../../utils/medals'

type UserAvatarProps = { name: string; avatar: Avatar | null | undefined; size?: number; className?: string; nights?: number }

/** Avatar del usuario: su personaje si lo creó, o sus iniciales. Muestra su medalla si tiene. */
export default function UserAvatar({ name, avatar, size = 40, className = '', nights }: UserAvatarProps) {
  // Los avatares guardados con el formato anterior se ignoran.
  const valid = avatar && 'body' in avatar ? avatar : null
  const medal = nights ? medalFor(nights) : null
  return (
    <span className={`user-avatar ${valid ? 'has-art' : ''} ${className}`} style={{ width: size, height: size, fontSize: size * 0.34 }}>
      {valid ? <AvatarSvg avatar={valid} /> : <span className="user-avatar-initials">{initials(name)}</span>}
      {medal && <span className="medal-badge" title={`${medal.name} · ${nights} ${nights === 1 ? 'noche' : 'noches'}`} style={{ fontSize: Math.max(size * 0.26, 11) }}>{medal.emoji}</span>}
    </span>
  )
}
