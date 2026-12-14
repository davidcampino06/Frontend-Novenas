import { useState } from 'react'
import { Dices, Save, Sparkles, Trash2 } from 'lucide-react'
import { errorMessage } from '../api/client'
import { AVATAR_ACCESSORIES, AVATAR_BODIES, type Avatar } from '../api/types'
import AvatarSvg from '../components/avatar/AvatarSvg'
import ChangePasswordCard from '../components/ChangePasswordCard'
import NotificationsCard from '../components/NotificationsCard'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { MEDALS, medalFor } from '../utils/medals'

const bodyLabels: Record<Avatar['body'], string> = { blob: 'Gomita', bear: 'Oso', cat: 'Gato', bunny: 'Conejo', penguin: 'Pingüino', monster: 'Monstruo', panda: 'Panda', fox: 'Zorro', dog: 'Perro', owl: 'Búho', snowman: 'Muñeco de nieve', robot: 'Robot', deer: 'Reno', gingerbread: 'Galleta de jengibre', polar: 'Oso polar', alien: 'Extraterrestre', unicorn: 'Unicornio', dino: 'Dinosaurio', koala: 'Koala', lion: 'León' }
const accLabels: Record<Avatar['acc'], string> = { none: 'Nada', santa: 'Gorro de Santa', reindeer: 'Cuernos de reno', elf: 'Gorro de elfo', crown: 'Corona', scarf: 'Bufanda', glasses: 'Gafas', headphones: 'Audífonos', beanie: 'Gorro de lana', bow: 'Moño', halo: 'Aureola', sunglasses: 'Gafas de sol', mustache: 'Bigote', earmuffs: 'Orejeras', hero: 'Superhéroe (capa y antifaz)', mask: 'Antifaz de héroe', cape: 'Capa de héroe', wrestler: 'Máscara de luchador', astronaut: 'Casco de astronauta', goggles: 'Gafas de aviador', candycane: 'Bastón de caramelo', star: 'Estrella de Belén', holly: 'Corona de acebo', lights: 'Luces navideñas', gift: 'Regalo', treehat: 'Gorro de arbolito', pirate: 'Pirata', party: 'Gorro de fiesta', cowboy: 'Sombrero vaquero', chef: 'Gorro de chef' }
const colors = ['eab84e', 'd63b4a', '2f8a63', '4aa3d8', '9b6bd6', 'f28cb1', 'c98455', 'f2f2f2', '5c5c66', 'ff8a3d', '8a5a3c', '6fd3a0', 'ffd84d', '1f4fa8', '00a6a6', 'c0392b']
const backgrounds = ['173f31', '0e2a3d', '5a1520', 'eab84e', '8fd3e8', 'f4a6b8', 'b9a4e8', 'fbf7ef', 'd63b4a', '2f8a63', '1d1d24', 'ffe6a7']
const tabs = ['Personaje', 'Color', 'Ojos', 'Boca', 'Accesorio', 'Fondo'] as const
type Tab = (typeof tabs)[number]

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)]!
const randomAvatar = (): Avatar => ({ body: pick(AVATAR_BODIES), color: pick(colors), eyes: Math.floor(Math.random() * 8), mouth: Math.floor(Math.random() * 8), acc: pick(AVATAR_ACCESSORIES.filter((acc) => acc !== 'none')), bg: pick(backgrounds) })

export default function ProfilePage() {
  const { user } = useAuth()
  const { updateMyAvatar, nights } = useNovenaData()
  const saved = user?.avatar && 'body' in user.avatar ? user.avatar : null
  const [draft, setDraft] = useState<Avatar>(() => saved ?? { body: 'bear', color: 'c98455', eyes: 1, mouth: 0, acc: 'santa', bg: '173f31' })
  const [tab, setTab] = useState<Tab>('Personaje')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [bounce, setBounce] = useState(0)

  if (!user) return null
  const myNights = nights[user.id] ?? 0
  const medal = medalFor(myNights)

  const set = (changes: Partial<Avatar>) => {
    setDraft((current) => ({ ...current, ...changes }))
    setBounce((value) => value + 1)
    setMessage('')
  }

  async function save(avatar: Avatar | null) {
    setSaving(true)
    setMessage('')
    try {
      await updateMyAvatar(avatar)
      setMessage(avatar ? '¡Avatar guardado! ✓' : 'Avatar eliminado')
    } catch (error) {
      setMessage(errorMessage(error, 'No se pudo guardar'))
    } finally {
      setSaving(false)
    }
  }

  const option = (key: string, selected: boolean, onClick: () => void, preview: Avatar, label?: string) => (
    <button key={key} className={`avatar-option ${selected ? 'selected' : ''}`} onClick={onClick} aria-pressed={selected}>
      <span className="avatar-option-art"><AvatarSvg avatar={preview} /></span>
      {label && <span>{label}</span>}
    </button>
  )

  return (
    <div className="page">
      <header className="section-header">
        <div className="avatar-stage">
          <div className="avatar-hero" key={bounce}><AvatarSvg avatar={draft} title={`Avatar de ${user.name}`} /></div>
          {medal && <span className="avatar-hero-medal" title={medal.name}>{medal.emoji}</span>}
        </div>
        <p className="kicker"><Sparkles size={13} /> Mi avatar</p>
        <h1 className="display">{user.name}</h1>
        <p className="lede">Arma tu personaje navideño para que la familia te reconozca.</p>
      </header>

      <div className="card avatar-editor">
        <div className="avatar-tabs" role="tablist">
          {tabs.map((item) => (
            <button key={item} role="tab" aria-selected={tab === item} className={tab === item ? 'selected' : ''} onClick={() => setTab(item)}>{item}</button>
          ))}
          <button className="avatar-random" onClick={() => set(randomAvatar())}><Dices size={16} /> Sorpréndeme</button>
        </div>

        <div className="avatar-options">
          {tab === 'Personaje' && AVATAR_BODIES.map((body) => option(body, draft.body === body, () => set({ body }), { ...draft, body, acc: 'none' }, bodyLabels[body]))}
          {tab === 'Color' && colors.map((color) => option(color, draft.color === color, () => set({ color }), { ...draft, color, acc: 'none' }))}
          {tab === 'Ojos' && [0, 1, 2, 3, 4, 5, 6, 7].map((eyes) => option(`e${eyes}`, draft.eyes === eyes, () => set({ eyes }), { ...draft, eyes, acc: 'none' }))}
          {tab === 'Boca' && [0, 1, 2, 3, 4, 5, 6, 7].map((mouth) => option(`m${mouth}`, draft.mouth === mouth, () => set({ mouth }), { ...draft, mouth, acc: 'none' }))}
          {tab === 'Accesorio' && AVATAR_ACCESSORIES.map((acc) => option(acc, draft.acc === acc, () => set({ acc }), { ...draft, acc }, accLabels[acc]))}
          {tab === 'Fondo' && backgrounds.map((bg) => option(bg, draft.bg === bg, () => set({ bg }), { ...draft, bg }))}
        </div>

        <div className="editor-footer">
          <span className="muted">{message}</span>
          {saved && <button className="btn btn-ghost" disabled={saving} onClick={() => save(null)}><Trash2 size={16} /> Quitar avatar</button>}
          <button className="btn btn-gold" disabled={saving} onClick={() => save(draft)}><Save size={16} /> {saving ? 'Guardando…' : 'Guardar avatar'}</button>
        </div>
      </div>

      <div className="card medals-card">
        <div className="list-head"><p className="kicker">Mis medallas</p><span className="muted">{myNights} {myNights === 1 ? 'noche' : 'noches'} de novena</span></div>
        <div className="medals">
          {MEDALS.map((item) => (
            <div key={item.min} className={`medal ${myNights >= item.min ? 'earned' : ''}`}>
              <span className="medal-icon">{item.emoji}</span>
              <strong>{item.name}</strong>
              <small>{item.description}</small>
            </div>
          ))}
        </div>
        <p className="muted small">Se ganan confirmando "Asistiré" en Días de novena; cuentan las noches que ya pasaron.</p>
      </div>

      <NotificationsCard />
      <ChangePasswordCard />
    </div>
  )
}
