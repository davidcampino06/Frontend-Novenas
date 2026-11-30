import { useEffect, useState } from 'react'
import type { Avatar } from '../../api/types'
import { avatarDataUri, cachedAvatarUri } from '../../utils/avatar'

/** Imagen del avatar; se genera en segundo plano y se guarda en caché. */
export default function AvatarImage({ avatar, fallback = null }: { avatar: Avatar; fallback?: React.ReactNode }) {
  const [loaded, setLoaded] = useState<{ key: string; uri: string } | null>(null)
  const key = `${avatar.style}|${avatar.seed}|${avatar.bg}`
  const uri = cachedAvatarUri(avatar) ?? (loaded?.key === key ? loaded.uri : null)

  useEffect(() => {
    if (cachedAvatarUri(avatar)) return
    let alive = true
    void avatarDataUri(avatar).then((value) => {
      if (alive) setLoaded({ key: `${avatar.style}|${avatar.seed}|${avatar.bg}`, uri: value })
    })
    return () => {
      alive = false
    }
  }, [avatar])

  return uri ? <img src={uri} alt="" /> : <>{fallback}</>
}
