import { useEffect, useState } from 'react'
import { Bell, BellOff, Download, Send, Smartphone } from 'lucide-react'
import { errorMessage } from '../api/client'
import { canPromptInstall, currentSubscription, disablePush, enablePush, isIOS, isStandalone, promptInstall, pushSupported, subscribeInstall, syncPush, testPush } from '../utils/pwa'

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
    void currentSubscription().then((sub) => {
      const on = Boolean(sub) && Notification.permission === 'granted'
      if (alive) setEnabled(on)
      // Si este celular ya estaba activado, lo volvemos a registrar en el servidor por si se perdió.
      if (on) void syncPush().catch(() => undefined)
    })
    return () => {
      alive = false
    }
  }, [])

  async function run(action: () => Promise<string | void>, done: string) {
    setBusy(true)
    setMessage('')
    try {
      const result = await action()
      setMessage(result || done)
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
        <p className="notify-hint"><Smartphone size={16} /><span>En iPhone primero instala la app: toca <strong>Compartir</strong> en Safari → <strong>Agregar a inicio</strong>, ábrela desde el ícono y vuelve aquí.</span></p>
      ) : pushSupported() && Notification.permission === 'denied' ? (
        <p className="notify-hint"><BellOff size={16} /><span>Las notificaciones están bloqueadas para esta página. En el celular ve a <strong>Ajustes → Aplicaciones → Chrome (o Novena) → Notificaciones</strong>, actívalas y vuelve aquí.</span></p>
      ) : !pushSupported() ? (
        <p className="notify-hint">Este navegador no permite notificaciones. Prueba con Chrome.</p>
      ) : (
        <div className="actions-row start">
          {enabled ? (
            <>
              <button className="btn btn-ghost" disabled={busy} onClick={() => run(async () => ((await testPush()) > 0 ? undefined : 'No pudimos hacer llegar la notificación a este celular. Revisa que las notificaciones de Chrome estén permitidas en los ajustes del teléfono y vuelve a intentarlo.'), 'Te enviamos una notificación de prueba 🔔. Si no la ves en unos segundos, revisa los ajustes de notificaciones del teléfono.')}><Send size={16} /> Probar</button>
              <button className="btn btn-ghost" disabled={busy} onClick={() => run(async () => { await disablePush(); setEnabled(false) }, 'Recordatorios desactivados en este dispositivo')}><BellOff size={16} /> Desactivar</button>
            </>
          ) : (
            <button className="btn btn-gold" disabled={busy} onClick={() => run(async () => { await enablePush(); setEnabled(true); return (await testPush()) > 0 ? undefined : 'No pudimos hacer llegar la notificación a este celular. Revisa que las notificaciones de Chrome estén permitidas en los ajustes del teléfono y vuelve a intentarlo.' }, '¡Listo! Te enviamos una notificación de prueba 🔔. Los recordatorios llegan del 15 al 24 de diciembre a las 5 p. m.')}><Bell size={16} /> Activar recordatorios</button>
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
