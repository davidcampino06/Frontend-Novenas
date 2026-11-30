import { useState } from 'react'
import { Check, Clock3, Users, X } from 'lucide-react'
import { errorMessage } from '../../api/client'
import type { AttendanceStatus } from '../../api/types'

type AttendancePanelProps = { day: number; status: AttendanceStatus; onChange: (status: AttendanceStatus) => Promise<void> }

const options: { status: AttendanceStatus; className: string; icon: typeof Check; title: string; hint: string }[] = [
  { status: 'attending', className: 'attending', icon: Check, title: 'Asistiré', hint: 'Estaré en el encuentro' },
  { status: 'not_attending', className: 'not-attending', icon: X, title: 'No asistiré', hint: 'No podré acompañar' },
  { status: 'pending', className: 'pending', icon: Clock3, title: 'Pendiente', hint: 'Aún no lo sé' },
]

export default function AttendancePanel({ day, status, onChange }: AttendancePanelProps) {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function choose(next: AttendanceStatus) {
    setSaving(true)
    setError('')
    try {
      await onChange(next)
    } catch (err) {
      setError(errorMessage(err, 'No se pudo guardar tu respuesta.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="attendance-manager panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">DÍA {day} DE LA NOVENA</p>
          <h3>¿Vas a acompañarnos?</h3>
          <p className="attendance-copy">Confirma tu asistencia para que la familia pueda organizarse.</p>
        </div>
        <Users size={20} className="panel-heading-icon" />
      </div>
      <div className="attendance-options">
        {options.map(({ status: option, className, icon: Icon, title, hint }) => (
          <button key={option} disabled={saving} className={status === option ? `selected ${className}` : ''} onClick={() => choose(option)}>
            <Icon size={17} />
            <span><strong>{title}</strong><small>{hint}</small></span>
          </button>
        ))}
      </div>
      {saving && <small className="fee-message">Guardando tu respuesta...</small>}
      {error && <p className="auth-error">{error}</p>}
    </section>
  )
}
