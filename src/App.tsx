import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router'
import { useAuth } from './context/AuthContext'
import { NovenaDataProvider } from './context/NovenaDataContext'
import AppLayout from './layouts/AppLayout'
import AuthPage from './pages/AuthPage'
import CalendarPage from './pages/CalendarPage'
import DashboardPage from './pages/DashboardPage'
import BingoPage from './pages/BingoPage'
import FamilyPage from './pages/FamilyPage'
import FeesPage from './pages/FeesPage'
import NotFoundPage from './pages/NotFoundPage'
import NovenaPage from './pages/NovenaPage'
import ProfilePage from './pages/ProfilePage'
import SongsPage from './pages/SongsPage'

/** Solo deja pasar a usuarios con sesión; si no, los manda al login. */
function ProtectedRoute() {
  const { user, ready } = useAuth()
  const location = useLocation()
  if (!ready) return <div className="splash"><span className="loader" /></div>
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return (
    <NovenaDataProvider>
      <Outlet />
    </NovenaDataProvider>
  )
}

export default function App() {
  const { ready } = useAuth()
  if (!ready) return <div className="splash"><span className="loader" /></div>

  return (
    <Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/registro" element={<AuthPage mode="register" />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="calendario" element={<CalendarPage />} />
          <Route path="novena" element={<NovenaPage />} />
          <Route path="cuota" element={<FeesPage />} />
          <Route path="bingo" element={<BingoPage />} />
          <Route path="villancicos" element={<SongsPage />} />
          <Route path="familia" element={<FamilyPage />} />
          <Route path="perfil" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
