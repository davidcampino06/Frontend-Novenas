import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { BookOpen } from 'lucide-react'
import { bogotaInstant, currentYear, daysBetween, novenaPhase, todayISO } from '../utils/dates'

function nextStart(now = new Date()) {
  const year = currentYear(now)
  const start = bogotaInstant(`${year}-12-16`)
  return start.getTime() > now.getTime() ? start : bogotaInstant(`${year + 1}-12-16`)
}

const pad = (value: number) => String(value).padStart(2, '0')

/** Antes de la novena: cuenta regresiva. Del 16 al 24: el día actual. */
export default function Countdown() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const phase = novenaPhase(now)
  if (phase.phase === 'during') {
    const today = todayISO(now)
    const toChristmasEve = daysBetween(today, `${today.slice(0, 4)}-12-24`)
    return (
      <div className="countdown live">
        <div className="countdown-now">
          <span><span className="live-dot" /> Hoy rezamos el <strong>día {phase.day}</strong></span>
          <small>{toChristmasEve === 0 ? '¡Feliz Nochebuena!' : `Faltan ${toChristmasEve} ${toChristmasEve === 1 ? 'día' : 'días'} para Nochebuena`}</small>
        </div>
        <Link to="/novena" className="btn btn-gold"><BookOpen size={17} /> Leer la novena</Link>
      </div>
    )
  }

  const distance = Math.max(nextStart(now).getTime() - now.getTime(), 0)
  const parts = [
    { value: Math.floor(distance / 86_400_000), label: 'días' },
    { value: Math.floor(distance / 3_600_000) % 24, label: 'horas' },
    { value: Math.floor(distance / 60_000) % 60, label: 'min' },
    { value: Math.floor(distance / 1000) % 60, label: 'seg' },
  ]
  return (
    <div className="countdown">
      <p className="kicker">La novena comienza el 16 de diciembre</p>
      <div className="countdown-values">
        {parts.map((part) => (
          <span key={part.label}><strong>{pad(part.value)}</strong><small>{part.label}</small></span>
        ))}
      </div>
    </div>
  )
}
