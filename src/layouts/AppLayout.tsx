import { useState, type ReactNode } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import { CalendarDays, ChevronRight, Gift, Heart, Home, Menu, Music2, Sparkles, Users, X } from 'lucide-react'
import ChristmasCountdown from '../components/ChristmasCountdown'
import CurrentDate from '../components/CurrentDate'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { currentYear } from '../utils/dates'
import { initials } from '../utils/names'

const sections = [
  { to: '/', label: 'Resumen', icon: Home },
  { to: '/calendario', label: 'Calendario', icon: CalendarDays },
  { to: '/novena', label: 'Novena', icon: Heart },
  { to: '/villancicos', label: 'Villancicos', icon: Music2 },
  { to: '/familia', label: 'Familia', icon: Users },
]

function NavItem({ to, icon, label, onNavigate }: { to: string; icon: ReactNode; label: string; onNavigate: () => void }) {
  return (
    <NavLink to={to} end={to === '/'} onClick={onNavigate} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
      {icon}<span>{label}</span>
    </NavLink>
  )
}

export default function AppLayout() {
  const { user, logout } = useAuth()
  const { loading, loadError, reload } = useNovenaData()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const current = sections.find((section) => (section.to === '/' ? location.pathname === '/' : location.pathname.startsWith(section.to)))
  const closeMenu = () => setMenuOpen(false)

  if (!user) return null

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Gift size={21} strokeWidth={2.5} /></div>
          <div><strong>Novena</strong><span>familiar</span></div>
          <button className="icon-button close-menu" onClick={closeMenu} aria-label="Cerrar menú"><X size={20} /></button>
        </div>
        <div className="season-label"><Sparkles size={14} /> Temporada {currentYear()}</div>
        <nav className="main-nav" aria-label="Navegación principal">
          <p className="nav-title">Mi novena</p>
          {sections.map(({ to, label, icon: Icon }) => <NavItem key={to} to={to} label={label} icon={<Icon size={18} />} onNavigate={closeMenu} />)}
        </nav>
        <div className="sidebar-bottom">
          <ChristmasCountdown />
          <div className="profile">
            <div className="avatar avatar-green">{initials(user.name)}</div>
            <div><strong>{user.name}</strong><span>{user.role === 'admin' ? 'Administrador' : 'Participante'}</span></div>
          </div>
          <button className="logout-button" onClick={logout}>Cerrar sesión</button>
        </div>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-toggle" onClick={() => setMenuOpen(true)} aria-label="Abrir menú"><Menu size={21} /></button>
          <div className="breadcrumb"><span>Mi novena</span><ChevronRight size={15} /><strong>{current?.label ?? 'Inicio'}</strong></div>
          <div className="top-actions"><div className="avatar avatar-green top-avatar">{initials(user.name)}</div></div>
        </header>
        <CurrentDate />
        {loadError ? (
          <div className="page">
            <div className="panel load-error">
              <h3>No pudimos cargar la información</h3>
              <p className="auth-error">{loadError}</p>
              <button className="primary-button" onClick={() => void reload()}>Reintentar</button>
            </div>
          </div>
        ) : loading ? (
          <div className="page"><p className="heading-copy">Cargando la novena...</p></div>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  )
}
