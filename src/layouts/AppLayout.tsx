import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import { LogOut, RotateCw, Sparkles } from 'lucide-react'
import { christmasMusic } from '../audio/christmasMusic'
import MusicPlayer from '../components/effects/MusicPlayer'
import MusicToggle from '../components/effects/MusicToggle'
import RefreshButton from '../components/RefreshButton'
import NorthPoleBackdrop from '../components/effects/NorthPoleBackdrop'
import UserAvatar from '../components/ui/UserAvatar'
import Snowfall from '../components/effects/Snowfall'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { sections } from '../data/sections'
import { currentYear } from '../utils/dates'

const YEAR = currentYear()

export default function AppLayout() {
  const { user, logout } = useAuth()
  const { loading, loadError, reload } = useNovenaData()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navRef = useRef<HTMLElement>(null)

  // Al cambiar de sección: volver arriba y centrar la pestaña activa en el menú del celular.
  useEffect(() => {
    window.scrollTo({ top: 0 })
    navRef.current?.querySelector('.nav-link.active')?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [location.pathname])

  // La música arranca con el primer toque o tecla al entrar (los navegadores no permiten sonido sin uno).
  useEffect(() => {
    const start = () => christmasMusic.autoStart()
    window.addEventListener('pointerdown', start, { once: true })
    window.addEventListener('keydown', start, { once: true })
    return () => {
      window.removeEventListener('pointerdown', start)
      window.removeEventListener('keydown', start)
    }
  }, [])

  if (!user) return null

  function handleLogout() {
    christmasMusic.stop(false)
    logout()
  }

  return (
    <div className="shell">
      <NorthPoleBackdrop />
      <Snowfall density={0.8} />
      <header className="topbar">
        <div className="topbar-inner">
          <NavLink to="/" className="brand">
            <img className="brand-mark" src="/logo.png" alt="" width={40} height={40} />
            <span className="brand-text">NOVENA<em>familiar</em></span>
          </NavLink>
          <nav className="nav" ref={navRef} aria-label="Secciones">
            {sections.map(({ key, path, label, icon: Icon }) => (
              <NavLink key={key} to={path} end={path === '/'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Icon size={15} strokeWidth={2.3} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="topbar-actions">
            <RefreshButton />
            <MusicToggle />
            <div className="account">
              <button className="avatar-btn" onClick={() => setMenuOpen((open) => !open)} aria-label="Mi cuenta" aria-expanded={menuOpen}><UserAvatar name={user.name} avatar={user.avatar} size={40} /></button>
              {menuOpen && (
                <div className="account-menu" role="menu">
                  <strong>{user.name}</strong>
                  <span>{user.role === 'admin' ? 'Administrador' : 'Participante'}</span>
                  <NavLink to="/perfil" className="menu-link" role="menuitem" onClick={() => setMenuOpen(false)}><Sparkles size={15} /> Mi avatar</NavLink>
                  <button onClick={handleLogout} role="menuitem"><LogOut size={15} /> Cerrar sesión</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="content">
        {loadError ? (
          <div className="state-card">
            <h2 className="display-sm">No pudimos cargar la información</h2>
            <p className="muted">{loadError}</p>
            <button className="btn btn-gold" onClick={() => void reload()}><RotateCw size={16} /> Reintentar</button>
          </div>
        ) : loading ? (
          <div className="state-card"><span className="loader" /><p className="muted">Encendiendo las velitas…</p></div>
        ) : (
          <div className="page-enter" key={location.pathname}><Outlet /></div>
        )}
      </main>

      <MusicPlayer />
      <footer className="footer">Hecho con cariño para la familia · Navidad {YEAR}</footer>
    </div>
  )
}
