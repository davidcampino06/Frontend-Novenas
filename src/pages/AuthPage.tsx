import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router'
import { Gift, LockKeyhole, LogIn, Phone, Sparkles, UserPlus } from 'lucide-react'
import { errorMessage } from '../api/client'
import { useAuth } from '../context/AuthContext'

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
    } catch (err) {
      setError(errorMessage(err, 'No se pudo completar la solicitud.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-illustration">
        <div className="auth-sparkle">✦</div>
        <div className="auth-tree" />
        <div className="auth-copy">
          <p className="eyebrow">UN ESPACIO PARA LOS NUESTROS</p>
          <h1>La Navidad<br /><em>se vive juntos.</em></h1>
          <p>Organiza cada encuentro, comparte la novena y mantén a toda la familia conectada.</p>
        </div>
      </div>
      <div className="auth-panel">
        <div className="auth-brand"><div className="brand-mark"><Gift size={21} /></div><div><strong>Novena</strong><span>familiar</span></div></div>
        <div className="auth-form-wrap">
          <p className="eyebrow">{isRegister ? 'CREAR CUENTA' : 'BIENVENIDO DE NUEVO'}</p>
          <h2>{isRegister ? 'Únete a la familia' : 'Inicia sesión'}</h2>
          <p className="auth-muted">{isRegister ? 'Regístrate con tus datos reales para entrar a la novena.' : 'Ingresa con el teléfono y contraseña que registraste.'}</p>
          <form onSubmit={submit}>
            {isRegister && (
              <label><span>Nombre completo</span><div className="input-wrap"><UserPlus size={16} /><input required autoComplete="name" maxLength={80} value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Ej. Ana Campiño" /></div></label>
            )}
            <label><span>Número de teléfono</span><div className="input-wrap"><Phone size={16} /><input required type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="300 000 0000" /></div></label>
            <label><span>Contraseña</span><div className="input-wrap"><LockKeyhole size={16} /><input required minLength={isRegister ? 6 : 1} type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} value={form.password} onChange={(event) => update('password', event.target.value)} placeholder="Mínimo 6 caracteres" /></div></label>
            {isRegister && (
              <label><span>Código de administrador <small>Opcional</small></span><div className="input-wrap"><Sparkles size={16} /><input value={form.adminCode} onChange={(event) => update('adminCode', event.target.value)} placeholder="Solo para las 2 personas admin" /></div></label>
            )}
            {error && <p className="auth-error">{error}</p>}
            <button type="submit" className="primary-button auth-submit" disabled={loading}>
              {loading ? 'Un momento...' : isRegister ? <><UserPlus size={16} /> Crear mi cuenta</> : <><LogIn size={16} /> Entrar a mi novena</>}
            </button>
          </form>
          <p className="auth-switch">
            {isRegister ? '¿Ya tienes una cuenta?' : '¿Todavía no tienes cuenta?'} <Link to={isRegister ? '/login' : '/registro'}>{isRegister ? 'Inicia sesión' : 'Regístrate'}</Link>
          </p>
          <p className="auth-note">Las cuentas nuevas entran como participantes. Solo dos cuentas pueden usar el código de administrador.</p>
        </div>
      </div>
    </div>
  )
}
