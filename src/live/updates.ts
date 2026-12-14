/**
 * Avisos de "hay algo nuevo":
 *  - Datos: alguien más guardó un cambio (día, pago, bingo…) → "Hay cambios nuevos · Actualizar".
 *  - App: se publicó una versión nueva → "Hay una versión nueva de la app · Actualizar".
 * La versión de los datos llega en el encabezado X-Data-Version de cada respuesta del servidor
 * y en /api/sync, que la app consulta cada 30 s mientras está abierta y visible.
 */
export type LastChange = { by: string | null; what: string; at: string } | null
type State = { dataStale: boolean; appStale: boolean; lastChange: LastChange }
type Listener = (state: State) => void

let state: State = { dataStale: false, appStale: false, lastChange: null }
let seen: string | null = null // versión de los datos que tiene esta pantalla
let latest: string | null = null // última versión que dijo el servidor
const listeners = new Set<Listener>()

function set(patch: Partial<State>) {
  state = { ...state, ...patch }
  listeners.forEach((listener) => listener(state))
}

export const liveUpdates = {
  get: () => state,
  subscribe(listener: Listener) {
    listeners.add(listener)
    return () => void listeners.delete(listener)
  },
}

const parse = (version: string) => {
  const [boot, count] = version.split('-')
  return { boot, count: Number(count) }
}

/** Lo llama el cliente HTTP con la versión que trae cada respuesta. */
export function observeDataVersion(version: string | null, ownWrite: boolean) {
  if (!version) return
  latest = version
  if (seen === null) {
    seen = version
    return
  }
  if (version === seen) return
  const a = parse(seen)
  const b = parse(version)
  // El servidor se reinició y nadie ha cambiado nada: no hay nada nuevo que mostrar.
  if (a.boot !== b.boot && b.count === 0) {
    seen = version
    return
  }
  // Mi propio cambio, y nadie más guardó algo entre medio.
  if (ownWrite && a.boot === b.boot && b.count === a.count + 1) {
    seen = version
    return
  }
  if (ownWrite) seen = version // mi cambio ya está en pantalla, pero alguien más también cambió algo
  set({ dataStale: true })
}

export function setLastChange(change: LastChange) {
  set({ lastChange: change })
}

/** Ocultar el aviso por ahora (vuelve a salir con el siguiente cambio). */
export function dismissUpdate() {
  if (latest) seen = latest
  set({ dataStale: false, appStale: false })
}

/** Recarga los datos sin recargar la página. */
export function applyDataUpdate() {
  if (latest) seen = latest
  set({ dataStale: false })
  window.dispatchEvent(new Event('novena:refresh-data'))
}

/* ---------- Versión de la app (cada publicación en Vercel) ---------- */
declare const __APP_BUILD__: string
export const APP_BUILD = typeof __APP_BUILD__ === 'string' ? __APP_BUILD__ : 'dev'

export async function checkAppVersion() {
  if (APP_BUILD === 'dev') return
  try {
    const response = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' })
    if (!response.ok) return
    const { build } = (await response.json()) as { build?: string }
    if (build && build !== APP_BUILD) set({ appStale: true })
  } catch {
    // sin internet: se revisa en el próximo intento
  }
}

/** Trae la versión nueva de la app: actualiza el service worker y recarga. */
export async function applyAppUpdate() {
  try {
    const registration = await navigator.serviceWorker?.getRegistration()
    await registration?.update()
  } catch {
    // no pasa nada: igual recargamos
  }
  window.location.reload()
}
