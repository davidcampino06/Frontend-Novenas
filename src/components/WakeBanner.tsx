import { useEffect, useState } from 'react'
import { serverWake } from '../api/client'

/** Aviso flotante mientras el servidor despierta (plan gratuito). */
export default function WakeBanner() {
  const [waking, setWaking] = useState(serverWake.get)
  useEffect(() => serverWake.subscribe(setWaking), [])
  if (!waking) return null
  return (
    <div className="wake-banner" role="status" aria-live="polite">
      <span className="wake-flake" aria-hidden="true">❄️</span>
      <div>
        <strong>Despertando los servidores…</strong>
        <small>Estaban dormidos por el frío 🥶. La primera vez puede tardar hasta un minuto; no cierres la app.</small>
      </div>
    </div>
  )
}
