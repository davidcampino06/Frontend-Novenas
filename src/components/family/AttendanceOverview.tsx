import { Check, Clock3, X } from 'lucide-react'
import type { AttendanceRecord, AttendanceStatus, User } from '../../api/types'

type AttendanceOverviewProps = { day: number; members: User[]; records: AttendanceRecord[] }

const labels: Record<AttendanceStatus, string> = { attending: 'Asistirá', not_attending: 'No asistirá', pending: 'Pendiente' }
const icons = { attending: Check, not_attending: X, pending: Clock3 }

export default function AttendanceOverview({ day, members, records }: AttendanceOverviewProps) {
  const statusOf = (userId: string): AttendanceStatus => records.find((record) => record.userId === userId)?.status ?? 'pending'
  const attending = members.filter((member) => statusOf(member.id) === 'attending').length

  return (
    <section className="attendance-overview panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">DÍA {day} · RESPUESTAS</p>
          <h3>Asistencia de la familia</h3>
          <p>Consulta quién confirmó para organizar el encuentro.</p>
        </div>
        <span className="attendance-count">{attending} asistirán</span>
      </div>
      <div className="attendance-overview-list">
        {members.length === 0 ? (
          <p className="bingo-empty">Aún no hay familiares registrados.</p>
        ) : (
          members.map((member) => {
            const status = statusOf(member.id)
            const Icon = icons[status]
            return (
              <div className="attendance-overview-row" key={member.id}>
                <div><strong>{member.name}</strong><small>{labels[status]}</small></div>
                <span className={`attendance-status ${status}`}><Icon size={13} />{labels[status]}</span>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}
