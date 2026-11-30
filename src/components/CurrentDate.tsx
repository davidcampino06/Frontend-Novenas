import { useEffect, useState } from 'react'
import { formatLongDate } from '../utils/dates'

export default function CurrentDate() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(timer)
  }, [])
  return <p className="eyebrow live-date">{formatLongDate(now)}</p>
}
