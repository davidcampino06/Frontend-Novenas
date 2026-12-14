import { useEffect, useState } from 'react'
import { RefreshCw, Sparkles, X } from 'lucide-react'
import { tokenStorage } from '../api/client'
import { syncApi } from '../live/syncApi'
import { applyAppUpdate, applyDataUpdate, checkAppVersion, dismissUpdate, liveUpdates, setLastChange } from '../live/updates'

const DATA_EVERY_MS = 30_000 // revisar cambios de la familia
const APP_EVERY_MS = 5 * 60_000 // revisar si hay versión nueva de la app

function timeAgo(iso: string) {
  const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60_000)
  if (minutes < 1) return 'hace un momento'
  if (minutes === 1) return 'hace 1 minuto'
  if (minutes < 60) return `hace ${minutes} minutos`
  return 'hace un rato'
}

/** Revisa cambios mientras la app está abierta y visible, y muestra el botón de actualizar. */
export default function UpdateBanner() {
  const [state, setState] = useState(liveUpdates.get)
  const [busy, setBusy] = useState(false)
  useEffect(() => liveUpdates.subscribe(setState), [])

  useEffect(() => {
    const visible = () => document.visibilityState === 'visible'
    const checkData = async () => {
      if (!visible() || !tokenStorage.get()) return
      try {
        const { lastChange } = await syncApi.get()
        setLastChange(lastChange)
      } catch {
        // sin conexión o servidor despertando: se intenta en la próxima vuelta
      }
    }
    const checkApp = () => visible() && void checkAppVersion()
    const onVisible = () => {
      if (!visible()) return
      void checkData()
      checkApp()
    }
    const dataTimer = window.setInterval(checkData, DATA_EVERY_MS)
    const appTimer = window.setInterval(checkApp, APP_EVERY_MS)
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('focus', onVisible)
    checkApp()
    return () => {
      window.clearInterval(dataTimer)
      window.clearInterval(appTimer)
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('focus', onVisible)
    }
  }, [])

  if (state.appStale) {
    return (
      <div className="update-banner" role="status" aria-live="polite">
        <Sparkles size={20} className="update-icon" />
        <div className="update-text">
          <strong>Hay una versión nueva de la app</strong>
          <small>Toca actualizar para ver las mejoras.</small>
        </div>
        <button className="btn btn-gold btn-sm" disabled={busy} onClick={() => { setBusy(true); void applyAppUpdate() }}>
          <RefreshCw size={14} className={busy ? 'spin' : ''} /> Actualizar
        </button>
        <button className="update-close" onClick={dismissUpdate} aria-label="Cerrar aviso" title="Ahora no"><X size={16} /></button>
      </div>
    )
  }

  if (state.dataStale) {
    const change = state.lastChange
    return (
      <div className="update-banner" role="status" aria-live="polite">
        <RefreshCw size={20} className="update-icon" />
        <div className="update-text">
          <strong>Hay cambios nuevos</strong>
          <small>{change ? `${change.by ?? 'Alguien'} actualizó ${change.what} ${timeAgo(change.at)}.` : 'Alguien de la familia hizo un cambio.'}</small>
        </div>
        <button className="btn btn-gold btn-sm" onClick={applyDataUpdate}>
          <RefreshCw size={14} /> Actualizar
        </button>
        <button className="update-close" onClick={dismissUpdate} aria-label="Cerrar aviso" title="Ahora no"><X size={16} /></button>
      </div>
    )
  }

  return null
}
