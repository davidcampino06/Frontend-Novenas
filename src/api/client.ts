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

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = tokenStorage.get()
  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
    })
  } catch {
    throw new ApiError(0, 'No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.')
  }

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
