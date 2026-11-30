import { useNavigate } from 'react-router'
import { CalendarDays, ChevronRight, CircleDollarSign, Clock3, Gift, MapPin, Users } from 'lucide-react'
import CountdownBanner from '../components/CountdownBanner'
import StatCard from '../components/StatCard'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { formatMoney, formatShortDate, formatTime, todayISO } from '../utils/dates'
import { firstName } from '../utils/names'

const SAVINGS_GOAL = 600_000

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { activeMembers, meetings, fees, bingos, bingoTotal } = useNovenaData()
  const today = todayISO()
  const upcoming = meetings.filter((meeting) => meeting.date >= today).slice(0, 3)
  const next = upcoming[0]
  const paidCount = activeMembers.filter((member) => fees.paidUserIds.includes(member.id)).length

  return (
    <>
      <CountdownBanner />
      <div className="page dashboard-page">
        <div className="page-heading">
          <div>
            <p className="eyebrow">RESUMEN DE TU NOVENA</p>
            <h1>Hola, {firstName(user?.name ?? '')} <span>✦</span></h1>
            <p className="heading-copy">Todo lo que necesitas para compartir en familia.</p>
          </div>
          <button className="outline-button" onClick={() => navigate('/calendario')}><CalendarDays size={16} /> Ver calendario</button>
        </div>

        <section className="today-hero">
          <div className="hero-copy">
            <div className="status-pill"><span /> {next?.date === today ? 'Encuentro de hoy' : 'Próximo encuentro'}</div>
            <h2>{next ? `Día ${next.day}` : '¡Hasta el próximo año!'}</h2>
            <p className="hero-title">{next ? `${formatShortDate(next.date)} · ${next.place}` : 'La novena de este año ya terminó'}</p>
            {next && (
              <div className="hero-meta">
                <span><Clock3 size={16} /> {formatTime(next.time)}</span>
                <span><MapPin size={16} /> {next.host}</span>
              </div>
            )}
            <button className="primary-button" onClick={() => navigate(next?.date === today ? '/novena' : '/calendario')}>
              {next?.date === today ? 'Leer la novena' : 'Ver calendario'} <ChevronRight size={17} />
            </button>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="moon" /><div className="star star-one">✦</div><div className="star star-two">✦</div>
            <div className="tree tree-left"><i /><i /><i /><b /></div><div className="tree tree-right"><i /><i /><i /><b /></div>
            <div className="house"><span /></div>
          </div>
        </section>

        <div className="section-header"><div><p className="eyebrow">TODO EN UN SOLO LUGAR</p><h2>Tu novena, de un vistazo</h2></div></div>
        <div className="stats-grid">
          <StatCard icon={<Users size={18} />} tone="green" value={`${activeMembers.length}`} label="Integrantes registrados" action="Ver integrantes" onClick={() => navigate('/familia')} />
          <StatCard icon={<CircleDollarSign size={18} />} tone="gold" value={`${paidCount} / ${activeMembers.length}`} label="Cuotas entregadas" action="Ver cuotas" onClick={() => navigate('/familia')} />
          <StatCard icon={<Gift size={18} />} tone="rose" value={`${bingos.length}`} label="Bingos registrados" action="Ver bingos" onClick={() => navigate('/familia')} />
        </div>

        <div className="content-grid">
          <section className="panel next-panel">
            <div className="panel-heading">
              <div><p className="eyebrow">PRÓXIMAMENTE</p><h3>Los siguientes días</h3></div>
              <button className="icon-button" aria-label="Ver calendario" onClick={() => navigate('/calendario')}><ChevronRight size={18} /></button>
            </div>
            {upcoming.length === 0 ? (
              <div className="dashboard-empty"><CalendarDays size={22} /><span>No hay más encuentros este año.</span></div>
            ) : (
              upcoming.map((meeting) => (
                <button className="day-row day-row-button" key={meeting.day} onClick={() => navigate('/calendario')}>
                  <div className="day-number">{meeting.day}</div>
                  <div className="day-info"><strong>{formatShortDate(meeting.date)} · {meeting.place}</strong><span>{formatTime(meeting.time)} · {meeting.host}</span></div>
                  <ChevronRight size={16} />
                </button>
              ))
            )}
          </section>
          <section className="panel saving-panel">
            <div className="panel-heading"><div><p className="eyebrow">AHORRO FAMILIAR</p><h3>Bingo de la novena</h3></div><div className="bingo-icon"><CircleDollarSign size={18} /></div></div>
            <div className="saving-amount">{formatMoney(bingoTotal)} <span>COP</span></div>
            <p className="muted">{bingos.length ? `Acumulado en ${bingos.length} ${bingos.length === 1 ? 'bingo' : 'bingos'}` : 'Sin bingos registrados todavía'}</p>
            <div className="progress-line"><span style={{ width: `${Math.min((bingoTotal / SAVINGS_GOAL) * 100, 100)}%` }} /></div>
            <div className="saving-foot"><span>Meta familiar</span><strong>{formatMoney(SAVINGS_GOAL)}</strong></div>
            <button className="soft-button" onClick={() => navigate('/familia')}>Ver registros <ChevronRight size={15} /></button>
          </section>
        </div>
      </div>
    </>
  )
}
