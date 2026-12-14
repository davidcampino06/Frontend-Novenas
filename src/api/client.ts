import { observeDataVersion } from '../live/updates'

const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api').replace(/\/$/, '')
const TOKEN_KEY = 'novena-token'

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
}

export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

let onUnauthorized: (() => void) | null = null
/** El AuthContext registra aquí qué hacer cuando la sesión expira (cerrar sesión). */
export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler
}

/* ---------- Despertar del servidor ----------
 * El servidor gratuito se duerme tras 15 min sin uso y tarda hasta ~1 min en despertar.
 * Mientras tanto mostramos un aviso y reintentamos solos en vez de fallar.
 */
type WakeListener = (waking: boolean) => void
let waking = false
const wakeListeners = new Set<WakeListener>()
function setWaking(value: boolean) {
  if (waking === value) return
  waking = value
  wakeListeners.forEach((listener) => listener(value))
}
export const serverWake = {
  get: () => waking,
  subscribe(listener: WakeListener) {
    wakeListeners.add(listener)
    return () => void wakeListeners.delete(listener)
  },
}

const SLOW_AFTER_MS = 3500 // si tarda más que esto, probablemente está despertando
const WAKE_TIMEOUT_MS = 100_000 // dejamos de reintentar después de ~1 min 40 s
const RETRY_STATUSES = new Set([502, 503, 504])
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Hace la petición y, si el servidor está dormido o arrancando, reintenta hasta que despierte. */
async function fetchWithWake(url: string, init: RequestInit): Promise<Response> {
  const started = Date.now()
  const slowTimer = setTimeout(() => setWaking(true), SLOW_AFTER_MS)
  let attempt = 0
  try {
    for (;;) {
      try {
        const response = await fetch(url, init)
        // 503 de nuestra API con mensaje propio (p. ej. salud) no es "dormido": solo reintentamos respuestas del proxy.
        const fromProxy = RETRY_STATUSES.has(response.status) && !response.headers.get('content-type')?.includes('application/json')
        if (!fromProxy) return response
      } catch (error) {
        if (!navigator.onLine) throw error
      }
      if (Date.now() - started > WAKE_TIMEOUT_MS) throw new Error('timeout')
      setWaking(true)
      attempt += 1
      await sleep(Math.min(2000 * attempt, 8000))
    }
  } finally {
    clearTimeout(slowTimer)
    setWaking(false)
  }
}

/** Despierta el servidor apenas se abre la app, mientras la persona escribe o carga. */
export function warmUpServer() {
  void fetchWithWake(`${API_URL}/health`, {}).catch(() => undefined)
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = tokenStorage.get()
  let response: Response
  try {
    response = await fetchWithWake(`${API_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
    })
  } catch {
    throw new ApiError(0, navigator.onLine ? 'El servidor no respondió. Intenta de nuevo en un momento.' : 'No tienes conexión a internet. Revisa tu WiFi o datos e intenta de nuevo.')
  }

  observeDataVersion(response.headers.get('X-Data-Version'), (options.method ?? 'GET') !== 'GET')

  const text = await response.text()
  let payload: unknown = {}
  try {
    payload = text ? JSON.parse(text) : {}
  } catch {
    throw new ApiError(response.status, 'El servidor respondió algo inesperado.')
  }

  if (!response.ok) {
    if (response.status === 401 && token) onUnauthorized?.()
    const message = (payload as { message?: string }).message ?? 'No se pudo completar la solicitud.'
    throw new ApiError(response.status, message)
  }
  return payload as T
}

export const json = (body: unknown) => JSON.stringify(body)

export function errorMessage(error: unknown, fallback = 'Algo salió mal.') {
  return error instanceof Error ? error.message : fallback
}
