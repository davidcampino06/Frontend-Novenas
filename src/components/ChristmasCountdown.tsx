import { useEffect, useState } from 'react'
import { daysBetween, todayISO } from '../utils/dates'

/** Días de calendario (hora de Colombia) hasta el próximo 24 de diciembre. */
function daysToChristmasEve() {
  const today = todayISO()
  const year = Number(today.slice(0, 4))
  const days = daysBetween(today, `${year}-12-24`)
  return days >= 0 ? days : daysBetween(today, `${year + 1}-12-24`)
}

export default function ChristmasCountdown() {
  const [days, setDays] = useState(daysToChristmasEve)
  useEffect(() => {
    const timer = window.setInterval(() => setDays(daysToChristmasEve()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="mini-card">
      <div className="mini-card-icon"><span className="christmas-countdown-icon">✦</span></div>
      <div>
        <strong>{days === 0 ? '¡Es Nochebuena!' : days === 1 ? 'Falta 1 día' : `Faltan ${days} días`}</strong>
        <span>{days === 0 ? 'Feliz Navidad en familia' : 'para la Nochebuena'}</span>
      </div>
    </div>
  )
}
