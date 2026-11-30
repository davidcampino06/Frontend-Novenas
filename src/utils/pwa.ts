/** Instalación como app (PWA) y notificaciones push. */
import { pushApi } from '../api/endpoints'

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

let deferredPrompt: InstallPrompt | null = null
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((listener) => listener())

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => console.warn('No se pudo registrar el service worker', error))
  })
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    deferredPrompt = event as InstallPrompt
    emit()
  })
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null
    emit()
  })
}

export const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

export function subscribeInstall(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
export const canPromptInstall = () => deferredPrompt !== null

export async function promptInstall() {
  if (!deferredPrompt) return false
  await deferredPrompt.prompt()
  const { outcome } = await deferredPrompt.userChoice
  deferredPrompt = null
  emit()
  return outcome === 'accepted'
}

// ---------- Notificaciones push ----------
export const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window

function base64ToUint8Array(base64: string) {
  const padding = '='.repeat((4 - (base64.length % 4)) % 4)
  const raw = atob((base64 + padding).replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(raw, (char) => char.charCodeAt(0))
}

export async function currentSubscription() {
  if (!pushSupported()) return null
  const registration = await navigator.serviceWorker.getRegistration()
  return (await registration?.pushManager.getSubscription()) ?? null
}

/** Pide permiso, crea la suscripción en este dispositivo y la registra en el servidor. */
export async function enablePush() {
  if (!pushSupported()) throw new Error('Este navegador no permite notificaciones.')
  const { key } = await pushApi.publicKey()
  if (!key) throw new Error('Las notificaciones aún no están configuradas en el servidor.')
  const permission = await Notification.requestPermission()
  if (permission !== 'granted') throw new Error('No diste permiso para las notificaciones. Puedes activarlo en los ajustes del navegador.')
  const registration = await navigator.serviceWorker.ready
  const subscription = (await registration.pushManager.getSubscription()) ?? (await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64ToUint8Array(key) }))
  await pushApi.subscribe(subscription.toJSON())
}

/** Vuelve a registrar en el servidor la suscripción de este dispositivo (por si se perdió). */
export async function syncPush() {
  if (!pushSupported() || Notification.permission !== 'granted') return false
  const subscription = await currentSubscription()
  if (!subscription) return false
  await pushApi.subscribe(subscription.toJSON())
  return true
}

/** Envía una prueba; si no llegó a ningún dispositivo, re-registra este y lo intenta otra vez. */
export async function testPush() {
  let { sent } = await pushApi.test()
  if (sent === 0 && (await syncPush())) ({ sent } = await pushApi.test())
  return sent
}

export async function disablePush() {
  const subscription = await currentSubscription()
  if (!subscription) return
  await pushApi.unsubscribe(subscription.endpoint).catch(() => undefined)
  await subscription.unsubscribe()
}
