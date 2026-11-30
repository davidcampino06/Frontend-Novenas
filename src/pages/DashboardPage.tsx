import { Link } from 'react-router'
import { ArrowRight, Clock3, MapPin, UserRound, Users } from 'lucide-react'
import Countdown from '../components/Countdown'
import NotificationsCard from '../components/NotificationsCard'
import GingerbreadHouse from '../components/effects/GingerbreadHouse'
import Emblem from '../components/ui/Emblem'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { sections, type SectionKey } from '../data/sections'
import { formatMoney, formatShortDate, formatTime, novenaPhase, todayISO } from '../utils/dates'
import { firstName } from '../utils/names'

export default function DashboardPage() {
  const { user } = useAuth()
  const { activeMembers, meetings, fees, bingos, bingoTotal, bingoGoal, myAttendance, summary } = useNovenaData()
  const today = todayISO()
  const phase = novenaPhase()
  const next = meetings.find((meeting) => meeting.date >= today)
  const isToday = next?.date === today
  const paidCount = activeMembers.filter((member) => fees.paidUserIds.includes(member.id)).length

  const stats: Record<Exclude<SectionKey, 'inicio'>, string> = {
    calendario: phase.phase === 'during' ? `Hoy: día ${phase.day}` : '9 encuentros',
    novena: phase.phase === 'during' ? `Leer día ${phase.day}` : 'Oraciones y gozos',
    cuota: `${paidCount}/${activeMembers.length} pagaron`,
    bingo: formatMoney(bingoTotal),
    villancicos: '12 canciones',
    familia: `${activeMembers.length} integrantes`,
  }

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Hola, {firstName(user?.name ?? '')} ✦</p>
          <h1 className="display-xl">Novena<br /><span>en familia</span></h1>
          <p className="lede">Del 16 al 24 de diciembre, una casa distinta cada noche. Aquí está todo lo que necesitas.</p>
          <Countdown />
        </div>
        <div className="hero-art">
          <GingerbreadHouse />
        </div>
      </section>

      {next && (
        <Link to="/calendario" className="next-meeting">
          <div className="next-day">
            <small>{isToday ? 'Hoy' : 'Próximo'}</small>
            <strong>{next.day}</strong>
            <small>de 9</small>
          </div>
          <div className="next-info">
            <p className="kicker">{formatShortDate(next.date)} · {isToday ? 'Encuentro de esta noche' : 'Próximo encuentro'}</p>
            <h2 className="display-sm">{next.place}</h2>
            <div className="meta">
              <span><Clock3 size={15} /> {formatTime(next.time)}</span>
              <span><UserRound size={15} /> {next.host}</span>
              <span><Users size={15} /> {summary.find((item) => item.day === next.day)?.attending ?? 0} confirmados</span>
              {isToday && <span className={`pill pill-${myAttendance}`}>{myAttendance === 'attending' ? 'Vas a asistir' : myAttendance === 'not_attending' ? 'No asistirás' : 'Confirma tu asistencia'}</span>}
            </div>
          </div>
          <MapPin className="next-pin" size={22} />
          <ArrowRight className="next-arrow" size={22} />
        </Link>
      )}

      <div className="notify-slot"><NotificationsCard compact /></div>

      <section className="tiles" aria-label="Secciones">
        {sections
          .filter((section) => section.key !== 'inicio')
          .map((section) => (
            <Link key={section.key} to={section.path} className={`tile tone-${section.tone}`}>
              <Emblem section={section} size="md" />
              <div>
                <h3>{section.label}</h3>
                <p>{section.tagline}</p>
              </div>
              <span className="tile-stat">{stats[section.key as Exclude<SectionKey, 'inicio'>]}</span>
              <ArrowRight className="tile-arrow" size={18} />
            </Link>
          ))}
      </section>

      <section className="goal">
        <div>
          <p className="kicker">Ahorro del bingo</p>
          <h2 className="display-md">{formatMoney(bingoTotal)} <small>de {formatMoney(bingoGoal)}</small></h2>
        </div>
        <div className="progress"><span style={{ width: `${Math.min((bingoTotal / bingoGoal) * 100, 100)}%` }} /></div>
        <p className="muted">{bingos.length ? `${bingos.length} ${bingos.length === 1 ? 'bingo registrado' : 'bingos registrados'}` : 'Aún no hay bingos registrados'}</p>
      </section>
    </div>
  )
}
