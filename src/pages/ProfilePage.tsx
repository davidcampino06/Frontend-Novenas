import { useState } from 'react'
import { Check, Dices, Save, Sparkles, Trash2 } from 'lucide-react'
import { errorMessage } from '../api/client'
import { AVATAR_STYLES, type Avatar, type AvatarStyle } from '../api/types'
import UserAvatar from '../components/ui/UserAvatar'
import AvatarImage from '../components/ui/AvatarImage'
import { avatarStyleLabels } from '../utils/avatar'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'

const backgrounds = ['eab84e', 'd63b4a', '2f8a63', '8fd3e8', 'c98455', 'b9a4e8', 'f4a6b8', '173f31']
const randomSeed = () => Math.random().toString(36).slice(2, 10)

export default function ProfilePage() {
  const { user } = useAuth()
  const { updateMyAvatar } = useNovenaData()
  const [draft, setDraft] = useState<Avatar>(() => user?.avatar ?? { style: 'adventurer', seed: user?.name ?? randomSeed(), bg: 'eab84e', hat: true })
  const [options, setOptions] = useState(() => Array.from({ length: 8 }, randomSeed))
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  if (!user) return null
  const set = (changes: Partial<Avatar>) => {
    setDraft((current) => ({ ...current, ...changes }))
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

  return (
    <div className="page">
      <header className="section-header">
        <UserAvatar name={user.name} avatar={draft} size={150} className="avatar-hero" />
        <p className="kicker"><Sparkles size={13} /> Mi avatar</p>
        <h1 className="display">{user.name}</h1>
        <p className="lede">Crea tu personaje para que toda la familia te reconozca.</p>
      </header>

      <div className="card avatar-editor">
        <p className="kicker">1 · Elige un estilo</p>
        <div className="style-grid">
          {AVATAR_STYLES.map((style: AvatarStyle) => (
            <button key={style} className={`style-option ${draft.style === style ? 'selected' : ''}`} onClick={() => set({ style })}>
              <span className="preview"><AvatarImage avatar={{ ...draft, style }} /></span>
              <span>{avatarStyleLabels[style]}</span>
            </button>
          ))}
        </div>

        <div className="list-head editor-step">
          <p className="kicker">2 · Escoge tu personaje</p>
          <button className="btn btn-ghost btn-sm" onClick={() => setOptions(Array.from({ length: 8 }, randomSeed))}><Dices size={15} /> Ver otros</button>
        </div>
        <div className="seed-grid">
          {options.map((seed) => (
            <button key={seed} className={`seed-option ${draft.seed === seed ? 'selected' : ''}`} onClick={() => set({ seed })} aria-label="Elegir este personaje">
              <AvatarImage avatar={{ ...draft, seed }} />
              {draft.seed === seed && <Check className="seed-check" size={16} />}
            </button>
          ))}
        </div>

        <p className="kicker editor-step">3 · Color de fondo</p>
        <div className="swatches">
          {backgrounds.map((bg) => (
            <button key={bg} className={`swatch ${draft.bg === bg ? 'selected' : ''}`} style={{ background: `#${bg}` }} onClick={() => set({ bg })} aria-label={`Fondo #${bg}`} />
          ))}
        </div>

        <label className="toggle editor-step">
          <input type="checkbox" checked={draft.hat} onChange={(event) => set({ hat: event.target.checked })} />
          <span className="toggle-track"><span /></span>
          Ponerme el gorro de Navidad 🎅
        </label>

        <div className="editor-footer">
          <span className="muted">{message}</span>
          {user.avatar && <button className="btn btn-ghost" disabled={saving} onClick={() => save(null)}><Trash2 size={16} /> Quitar avatar</button>}
          <button className="btn btn-gold" disabled={saving} onClick={() => save(draft)}><Save size={16} /> {saving ? 'Guardando…' : 'Guardar avatar'}</button>
        </div>
      </div>

      <p className="credits">
        Personajes de <a href="https://www.dicebear.com" target="_blank" rel="noreferrer">DiceBear</a>: Adventurer y Lorelei por Lisa Wischofsky, Avataaars por Pablo Stanley, Fun Emoji por Davis Uche, Notionists por Zoish y Big Smile por Ashley Seo (licencias CC BY 4.0 / CC0 / libre uso).
      </p>
    </div>
  )
}
