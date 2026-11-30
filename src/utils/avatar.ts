import type { Avatar, AvatarStyle } from '../api/types'

/**
 * Estilos de DiceBear (https://www.dicebear.com/licenses). Los créditos están en la página "Mi avatar".
 * Cada estilo se descarga solo cuando se usa, para que la app cargue rápido.
 */
export const avatarStyleLabels: Record<AvatarStyle, string> = {
  adventurer: 'Aventurero',
  avataaars: 'Caricatura',
  lorelei: 'Ilustrado',
  'fun-emoji': 'Emoji',
  notionists: 'Boceto',
  'big-smile': 'Sonrisa',
}

const loaders: Record<AvatarStyle, () => Promise<unknown>> = {
  adventurer: () => import('@dicebear/adventurer'),
  avataaars: () => import('@dicebear/avataaars'),
  lorelei: () => import('@dicebear/lorelei'),
  'fun-emoji': () => import('@dicebear/fun-emoji'),
  notionists: () => import('@dicebear/notionists'),
  'big-smile': () => import('@dicebear/big-smile'),
}

const cache = new Map<string, string>()
const keyOf = (avatar: Avatar) => `${avatar.style}|${avatar.seed}|${avatar.bg}`

export function cachedAvatarUri(avatar: Avatar): string | null {
  return cache.get(keyOf(avatar)) ?? null
}

export async function avatarDataUri(avatar: Avatar): Promise<string> {
  const key = keyOf(avatar)
  const cached = cache.get(key)
  if (cached) return cached
  const [{ createAvatar }, style] = await Promise.all([import('@dicebear/core'), loaders[avatar.style]()])
  // oxlint-disable-next-line typescript/no-explicit-any
  const uri = createAvatar(style as any, { seed: avatar.seed, backgroundColor: [avatar.bg], radius: 50 }).toDataUri()
  cache.set(key, uri)
  return uri
}
