import { useEffect, useState } from 'react'
import { Bell, BellOff, Download, Send, Smartphone } from 'lucide-react'
import { errorMessage } from '../api/client'
import { pushApi } from '../api/endpoints'
import { canPromptInstall, currentSubscription, disablePush, enablePush, isIOS, isStandalone, promptInstall, pushSupported, subscribeInstall } from '../utils/pwa'

/** Tarjeta para instalar la app y activar los recordatorios en este dispositivo. */
export default function NotificationsCard({ compact = false }: { compact?: boolean }) {
  const [enabled, setEnabled] = useState<boolean | null>(null)
  const [installable, setInstallable] = useState(canPromptInstall())
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const standalone = isStandalone()
  const ios = isIOS()

  useEffect(() => subscribeInstall(() => setInstallable(canPromptInstall())), [])
  useEffect(() => {
    let alive = true
    void currentSubscription().then((sub) => alive && setEnabled(Boolean(sub) && Notification.permission === 'granted'))
    return () => {
      alive = false
    }
  }, [])

  async function run(action: () => Promise<void>, done: string) {
    setBusy(true)
    setMessage('')
    try {
      await action()
      setMessage(done)
    } catch (error) {
      setMessage(errorMessage(error, 'Algo salió mal.'))
    } finally {
      setBusy(false)
    }
  }

  if (compact && enabled) return null
  const needsInstallForPush = ios && !standalone

  return (
    <div className={`card notify-card ${compact ? 'compact' : ''}`}>
      <div className="notify-head">
        <span className="notify-icon"><Bell size={22} /></span>
        <div>
          <p className="kicker">Recordatorios</p>
          <h3>{enabled ? 'Recordatorios activados ✓' : 'Que no se te pase ninguna noche'}</h3>
          <p className="muted">Te avisamos en este celular el día anterior y cada noche de novena a las 5 p. m., con el lugar y la hora.</p>
        </div>
      </div>

      {needsInstallForPush ? (
        <p className="notify-hint"><Smartphone size={16} /> En iPhone primero instala la app: toca <strong>Compartir</strong> en Safari → <strong>Agregar a inicio</strong>, ábrela desde el ícono y vuelve aquí.</p>
      ) : !pushSupported() ? (
        <p className="notify-hint">Este navegador no permite notificaciones. Prueba con Chrome.</p>
      ) : (
        <div className="actions-row start">
          {enabled ? (
            <>
              <button className="btn btn-ghost" disabled={busy} onClick={() => run(async () => { await pushApi.test() }, 'Te enviamos una notificación de prueba 🔔')}><Send size={16} /> Probar</button>
              <button className="btn btn-ghost" disabled={busy} onClick={() => run(async () => { await disablePush(); setEnabled(false) }, 'Recordatorios desactivados en este dispositivo')}><BellOff size={16} /> Desactivar</button>
            </>
          ) : (
            <button className="btn btn-gold" disabled={busy} onClick={() => run(async () => { await enablePush(); setEnabled(true) }, '¡Listo! Te llegarán los recordatorios 🎄')}><Bell size={16} /> Activar recordatorios</button>
          )}
        </div>
      )}

      {!standalone && (installable || ios) && (
        <div className="install-strip">
          <span><Download size={16} /> Instala la Novena en tu celular como una app.</span>
          {installable && <button className="btn btn-ghost btn-sm" onClick={() => void promptInstall()}>Instalar</button>}
        </div>
      )}
      {message && <p className="muted notify-msg">{message}</p>}
    </div>
  )
}
