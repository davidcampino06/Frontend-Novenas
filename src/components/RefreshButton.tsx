import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { applyAppUpdate, applyDataUpdate, checkAppVersion, liveUpdates } from '../live/updates'

/**
 * Botón fijo de "Actualizar" en la barra de arriba. Siempre disponible:
 * trae la versión nueva de la app si la hay y, si no, recarga los datos sin cerrar la app.
 * Muestra un punto dorado cuando hay cambios pendientes.
 */
export default function RefreshButton() {
  const [state, setState] = useState(liveUpdates.get)
  const [busy, setBusy] = useState(false)
  useEffect(() => liveUpdates.subscribe(setState), [])
  const pending = state.dataStale || state.appStale

  async function refresh() {
    setBusy(true)
    await checkAppVersion()
    if (liveUpdates.get().appStale) {
      await applyAppUpdate()
      return
    }
    applyDataUpdate()
    window.setTimeout(() => setBusy(false), 900)
  }

  const label = pending ? 'Hay cambios nuevos: toca para actualizar' : 'Actualizar'
  return (
    <button className={`music-toggle refresh-btn ${pending ? 'on' : ''}`} onClick={() => void refresh()} disabled={busy} aria-label={label} title={label}>
      <RefreshCw size={16} className={busy ? 'spin' : ''} />
      {pending && <span className="refresh-dot" aria-hidden="true" />}
    </button>
  )
}
