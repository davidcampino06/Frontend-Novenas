// Todas las fechas de la novena se calculan en hora de Colombia, sin importar
// la zona horaria del dispositivo (evita el error de usar UTC con toISOString()).
export const NOVENA_TIMEZONE = 'America/Bogota'
const BOGOTA_OFFSET = '-05:00' // Colombia no tiene horario de verano
const DAY_MS = 86_400_000

/** Fecha de hoy en Colombia como YYYY-MM-DD. */
export function todayISO(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: NOVENA_TIMEZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
}

export function currentYear(now = new Date()): number {
  return Number(todayISO(now).slice(0, 4))
}

/** Instante exacto de una fecha/hora de Colombia. */
export function bogotaInstant(date: string, time = '00:00'): Date {
  return new Date(`${date}T${time}:00${BOGOTA_OFFSET}`)
}

/** Días de calendario entre dos fechas YYYY-MM-DD. */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS)
}

export type NovenaPhase = { phase: 'before'; startsIn: number } | { phase: 'during'; day: number } | { phase: 'after' }

/** En qué momento de la novena estamos: antes del 16, durante (día 1–9) o después del 24 de diciembre. */
export function novenaPhase(now = new Date()): NovenaPhase {
  const today = todayISO(now)
  const year = Number(today.slice(0, 4))
  const offset = daysBetween(`${year}-12-16`, today)
  if (offset < 0) return { phase: 'before', startsIn: -offset }
  if (offset <= 8) return { phase: 'during', day: offset + 1 }
  return { phase: 'after' }
}

/** Día de la novena a mostrar por defecto: el de hoy, el 1 antes de empezar o el 9 al terminar. */
export function currentNovenaDay(now = new Date()): number {
  const state = novenaPhase(now)
  if (state.phase === 'during') return state.day
  return state.phase === 'before' ? 1 : 9
}

export function formatShortDate(date: string): string {
  if (!date) return 'Sin fecha'
  return new Intl.DateTimeFormat('es-CO', { day: '2-digit', month: 'short', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`)).replace('.', '').toUpperCase()
}

export function formatLongDate(now = new Date()): string {
  return new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: NOVENA_TIMEZONE }).format(now).toUpperCase()
}

/** "19:00" → "7:00 p. m." */
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':').map(Number)
  if (hours === undefined || minutes === undefined || Number.isNaN(hours)) return time
  return new Intl.DateTimeFormat('es-CO', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2000, 0, 1, hours, minutes)))
}

export function formatMoney(value: number): string {
  return `$${value.toLocaleString('es-CO')}`
}
