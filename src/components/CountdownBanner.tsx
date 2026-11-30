import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { bogotaInstant, currentYear, novenaPhase } from '../utils/dates'

function nextStart(now = new Date()) {
  const year = currentYear(now)
  const start = bogotaInstant(`${year}-12-16`)
  return start.getTime() > now.getTime() ? start : bogotaInstant(`${year + 1}-12-16`)
}

function remaining(target: Date) {
  const distance = Math.max(target.getTime() - Date.now(), 0)
  return { days: Math.floor(distance / 86_400_000), hours: Math.floor(distance / 3_600_000) % 24, minutes: Math.floor(distance / 60_000) % 60, seconds: Math.floor(distance / 1000) % 60 }
}

const pad = (value: number) => String(value).padStart(2, '0')

/** Antes de la novena: cuenta regresiva. Del 16 al 24: muestra el día actual. */
export default function CountdownBanner() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const phase = novenaPhase(now)

  if (phase.phase === 'during') {
    return (
      <section className="countdown-banner">
        <div>
          <p className="eyebrow">LA NOVENA ESTÁ EN CURSO</p>
          <h2>Hoy rezamos el día {phase.day} de 9</h2>
          <p>{phase.day === 9 ? '¡Feliz Nochebuena! Último día de la novena.' : `Faltan ${9 - phase.day} días para la Nochebuena.`}</p>
        </div>
        <Link className="primary-button" to="/novena">Leer la novena de hoy</Link>
      </section>
    )
  }

  const time = remaining(nextStart(now))
  return (
    <section className="countdown-banner">
      <div>
        <p className="eyebrow">{phase.phase === 'after' ? 'NOS VEMOS EL PRÓXIMO AÑO' : 'PRÓXIMO ENCUENTRO'}</p>
        <h2>La novena comienza el 16 de diciembre</h2>
        <p>Cuenta regresiva en tiempo real para el primer día.</p>
      </div>
      <div className="countdown-values">
        <span><strong>{pad(time.days)}</strong><small>días</small></span><b>:</b>
        <span><strong>{pad(time.hours)}</strong><small>horas</small></span><b>:</b>
        <span><strong>{pad(time.minutes)}</strong><small>min</small></span><b>:</b>
        <span><strong>{pad(time.seconds)}</strong><small>seg</small></span>
      </div>
    </section>
  )
}
