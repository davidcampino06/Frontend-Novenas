import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router'
import { KeyRound, LogIn, Phone, UserRound, UserPlus } from 'lucide-react'
import { errorMessage } from '../api/client'
import PasswordInput from '../components/PasswordInput'
import { christmasMusic } from '../audio/christmasMusic'
import SantaScene from '../components/effects/SantaScene'
import Snowfall from '../components/effects/Snowfall'
import { useAuth } from '../context/AuthContext'
import { BrandIcon } from '../data/sections'

type Mode = 'login' | 'register'

const LIMITS = { name: 40, phone: 15, password: 15, adminCode: 40 }

function Counter({ value, max }: { value: string; max: number }) {
  return <small className={`counter ${value.length >= max ? 'full' : ''}`}>{value.length}/{max}</small>
}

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
      christmasMusic.autoStart()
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
                <span>Nombre completo <Counter value={form.name} max={LIMITS.name} /></span>
                <div className="input"><UserRound size={17} /><input required autoComplete="name" maxLength={LIMITS.name} value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Ana Campiño" /></div>
              </label>
            )}
            <label className="field">
              <span>Teléfono</span>
              <div className="input"><Phone size={17} /><input required type="tel" inputMode="tel" autoComplete="tel" maxLength={LIMITS.phone} value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="300 000 0000" /></div>
            </label>
            <label className="field">
              <span>Contraseña {isRegister && <Counter value={form.password} max={LIMITS.password} />}</span>
              <PasswordInput required minLength={isRegister ? 6 : 1} maxLength={isRegister ? LIMITS.password : undefined} autoComplete={isRegister ? 'new-password' : 'current-password'} value={form.password} onChange={(event) => update('password', event.target.value)} placeholder={isRegister ? "Entre 6 y 15 caracteres" : "Tu contraseña"} />
            </label>
            {isRegister && (
              <label className="field">
                <span>Código de administrador <small>opcional</small></span>
                <div className="input"><KeyRound size={17} /><input maxLength={LIMITS.adminCode} value={form.adminCode} onChange={(event) => update('adminCode', event.target.value)} placeholder="Solo para los 2 administradores" /></div>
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
          {!isRegister && <p className="auth-note">¿Olvidaste tu contraseña? Pídele a un administrador de la familia que te dé una nueva desde la sección Familia.</p>}
          <p className="auth-note">Al entrar sonará música navideña 🎶 · puedes quitarla con el botón de música.</p>
        </div>
      </div>
    </div>
  )
}
