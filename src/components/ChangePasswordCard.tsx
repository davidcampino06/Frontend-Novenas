import { useState, type FormEvent } from 'react'
import { KeyRound } from 'lucide-react'
import { errorMessage } from '../api/client'
import { authApi } from '../api/endpoints'
import PasswordInput from './PasswordInput'

export default function ChangePasswordCard() {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)

  async function submit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setMessage(null)
    try {
      await authApi.changePassword(current, next)
      setCurrent('')
      setNext('')
      setMessage({ ok: true, text: 'Listo, tu contraseña quedó cambiada. Úsala la próxima vez que entres.' })
    } catch (err) {
      setMessage({ ok: false, text: errorMessage(err, 'No se pudo cambiar la contraseña.') })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card password-card">
      <div className="notify-icon"><KeyRound size={22} /></div>
      <p className="kicker">Seguridad</p>
      <h3 className="display-sm">Cambiar contraseña</h3>
      <p className="muted">Si un administrador te dio una contraseña temporal, cámbiala aquí por una tuya.</p>
      <form className="form" onSubmit={submit}>
        <label className="field">
          <span>Contraseña actual</span>
          <PasswordInput required autoComplete="current-password" value={current} onChange={(event) => setCurrent(event.target.value)} placeholder="La que usas hoy" />
        </label>
        <label className="field">
          <span>Contraseña nueva</span>
          <PasswordInput required minLength={6} maxLength={15} autoComplete="new-password" value={next} onChange={(event) => setNext(event.target.value)} placeholder="Entre 6 y 15 caracteres" />
        </label>
        {message && <p className={message.ok ? 'notify-msg' : 'alert'}>{message.text}</p>}
        <button className="btn btn-gold" disabled={busy}>{busy ? 'Guardando…' : 'Cambiar contraseña'}</button>
      </form>
    </div>
  )
}
