import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router'
import { KeyRound, LockKeyhole, LogIn, Phone, UserRound, UserPlus } from 'lucide-react'
import { errorMessage } from '../api/client'
import { christmasMusic } from '../audio/christmasMusic'
import SantaScene from '../components/effects/SantaScene'
import Snowfall from '../components/effects/Snowfall'
import { useAuth } from '../context/AuthContext'
import { BrandIcon } from '../data/sections'

type Mode = 'login' | 'register'

export default function AuthPage({ mode }: { mode: Mode }) {
  const { user, login, register } = useAuth()
  const [form, setForm] = useState({ name: '', phone: '', password: '', adminCode: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const update = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }))
  const isRegister = mode === 'register'

  if (user) return <Navigate to="/" replace />

  async function submit(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      if (isRegister) await register(form)
      else await login({ phone: form.phone, password: form.password })
      // El clic en "Entrar" cuenta como interacción, así que el navegador deja sonar la música.
      christmasMusic.playOnLogin()
    } catch (err) {
      setError(errorMessage(err, 'No se pudo completar la solicitud.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth">
      <SantaScene />
      <Snowfall density={1} />
      <div className="auth-layout">
        <div className="auth-hero">
          <div className="brand brand-light">
            <span className="brand-mark"><BrandIcon size={18} strokeWidth={2.4} /></span>
            <span className="brand-text">NOVENA<em>familiar</em></span>
          </div>
          <h1 className="display-xl">La Navidad<br /><span>se vive</span><br />juntos</h1>
          <p className="lede">Nueve noches para rezar, cantar y compartir. Organiza cada encuentro y mantén a toda la familia conectada.</p>
        </div>

        <div className="auth-card">
          <p className="kicker">{isRegister ? 'Crear cuenta' : 'Bienvenido de nuevo'}</p>
          <h2 className="display-md">{isRegister ? 'Únete a la familia' : 'Inicia sesión'}</h2>
          <form onSubmit={submit} className="form">
            {isRegister && (
              <label className="field">
                <span>Nombre completo</span>
                <div className="input"><UserRound size={17} /><input required autoComplete="name" maxLength={80} value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Ana Campiño" /></div>
              </label>
            )}
            <label className="field">
              <span>Teléfono</span>
              <div className="input"><Phone size={17} /><input required type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="300 000 0000" /></div>
            </label>
            <label className="field">
              <span>Contraseña</span>
              <div className="input"><LockKeyhole size={17} /><input required minLength={isRegister ? 6 : 1} type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} value={form.password} onChange={(event) => update('password', event.target.value)} placeholder="Mínimo 6 caracteres" /></div>
            </label>
            {isRegister && (
              <label className="field">
                <span>Código de administrador <small>opcional</small></span>
                <div className="input"><KeyRound size={17} /><input value={form.adminCode} onChange={(event) => update('adminCode', event.target.value)} placeholder="Solo para los 2 administradores" /></div>
              </label>
            )}
            {error && <p className="alert">{error}</p>}
            <button type="submit" className="btn btn-gold btn-block" disabled={loading}>
              {loading ? 'Un momento…' : isRegister ? <><UserPlus size={18} /> Crear mi cuenta</> : <><LogIn size={18} /> Entrar a mi novena</>}
            </button>
          </form>
          <p className="auth-switch">
            {isRegister ? '¿Ya tienes cuenta?' : '¿Aún no tienes cuenta?'} <Link to={isRegister ? '/login' : '/registro'}>{isRegister ? 'Inicia sesión' : 'Regístrate'}</Link>
          </p>
          <p className="auth-note">Al entrar sonará un villancico 🎶 · puedes silenciarlo con el botón de música.</p>
        </div>
      </div>
    </div>
  )
}
