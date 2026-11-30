import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { setUnauthorizedHandler, tokenStorage } from '../api/client'
import { authApi } from '../api/endpoints'
import type { LoginForm, RegisterForm, User } from '../api/types'

type AuthContextValue = {
  user: User | null
  ready: boolean
  isAdmin: boolean
  login: (form: LoginForm) => Promise<void>
  register: (form: RegisterForm) => Promise<void>
  logout: () => void
  /** Actualiza los datos del usuario en sesión (por ejemplo, tras cambiar su avatar). */
  setCurrentUser: (user: User) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  // Sin token guardado no hay nada que verificar: la app está lista de inmediato.
  const [ready, setReady] = useState(() => !tokenStorage.get())

  const logout = useCallback(() => {
    tokenStorage.clear()
    setUser(null)
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(logout)
    return () => setUnauthorizedHandler(null)
  }, [logout])

  useEffect(() => {
    if (!tokenStorage.get()) return
    authApi
      .me()
      .then(({ user: current }) => setUser(current))
      .catch(() => tokenStorage.clear())
      .finally(() => setReady(true))
  }, [])

  const login = useCallback(async (form: LoginForm) => {
    const result = await authApi.login(form)
    tokenStorage.set(result.token)
    setUser(result.user)
  }, [])

  const register = useCallback(async (form: RegisterForm) => {
    const result = await authApi.register(form)
    tokenStorage.set(result.token)
    setUser(result.user)
  }, [])

  const value = useMemo(() => ({ user, ready, isAdmin: user?.role === 'admin', login, register, logout, setCurrentUser: setUser }), [user, ready, login, register, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return context
}
