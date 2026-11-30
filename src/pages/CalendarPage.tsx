import { useState } from 'react'
import { CalendarDays, Check, Clock3, MapPin, Save, Users } from 'lucide-react'
import { errorMessage } from '../api/client'
import type { Meeting, MeetingChanges } from '../api/types'
import PageTitle from '../components/PageTitle'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { formatShortDate, formatTime, todayISO } from '../utils/dates'

const toForm = (meeting?: Meeting): MeetingChanges => ({ time: meeting?.time ?? '19:00', place: meeting?.place ?? '', host: meeting?.host ?? '', notes: meeting?.notes ?? '' })

function ParticipantCalendar({ meetings }: { meetings: Meeting[] }) {
  const today = todayISO()
  return (
    <div className="participant-calendar-list">
      {meetings.map((meeting) => (
        <article className={`participant-calendar-card ${meeting.date === today ? 'today' : ''}`} key={meeting.day}>
          <div className="calendar-manager-number">{meeting.day}</div>
          <div>
            <p className="eyebrow">DÍA {meeting.day} · {formatShortDate(meeting.date)}{meeting.date === today ? ' · HOY' : ''}</p>
            <h3>{meeting.place}</h3>
            <p><Clock3 size={14} /> {formatTime(meeting.time)} <span>·</span> <Users size={14} /> {meeting.host}</p>
            {meeting.notes && <small>{meeting.notes}</small>}
          </div>
        </article>
      ))}
    </div>
  )
}

function MeetingForm({ meeting, onSave }: { meeting: Meeting; onSave: (day: number, changes: MeetingChanges) => Promise<void> }) {
  const [form, setForm] = useState<MeetingChanges>(() => toForm(meeting))
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  async function save() {
    setSaving(true)
    setMessage('')
    try {
      await onSave(meeting.day, form)
      setMessage('Día actualizado')
    } catch (error) {
      setMessage(errorMessage(error, 'No se pudo guardar'))
    } finally {
      setSaving(false)
    }
  }

  const field = (key: keyof MeetingChanges) => ({ value: form[key], onChange: (event: { target: { value: string } }) => setForm({ ...form, [key]: event.target.value }) })

  return (
    <section className="panel meeting-editor">
      <div className="panel-heading">
        <div><p className="eyebrow">CONFIGURAR ENCUENTRO</p><h3>Día {meeting.day} · {formatShortDate(meeting.date)}</h3></div>
        <CalendarDays size={20} className="panel-heading-icon" />
      </div>
      <div className="meeting-editor-fields">
        <label><span>Hora</span><div className="meeting-input-icon"><Clock3 size={15} /><input type="time" required {...field('time')} /></div></label>
        <label><span>Lugar</span><div className="meeting-input-icon"><MapPin size={15} /><input maxLength={120} {...field('place')} placeholder="Casa familiar" /></div></label>
        <label><span>Responsable</span><div className="meeting-input-icon"><Users size={15} /><input maxLength={120} {...field('host')} placeholder="Nombre o familia" /></div></label>
        <label className="meeting-notes"><span>Indicaciones especiales</span><textarea maxLength={500} {...field('notes')} placeholder="Qué llevar, parqueadero, dirección..." /></label>
      </div>
      <div className="meeting-editor-footer">
        <span className="fee-message">{message}</span>
        <button className="primary-button" disabled={saving} onClick={save}><Save size={15} /> {saving ? 'Guardando...' : 'Guardar cambios'}</button>
      </div>
    </section>
  )
}

function MeetingEditor({ meetings, onSave, initialDay }: { meetings: Meeting[]; onSave: (day: number, changes: MeetingChanges) => Promise<void>; initialDay: number }) {
  const [selectedDay, setSelectedDay] = useState(initialDay)
  const selected = meetings.find((meeting) => meeting.day === selectedDay)

  return (
    <div className="calendar-manager-layout">
      <div className="calendar-manager-list">
        {meetings.map((meeting) => (
          <button className={`calendar-manager-day ${selectedDay === meeting.day ? 'selected' : ''}`} key={meeting.day} onClick={() => setSelectedDay(meeting.day)}>
            <span className="calendar-manager-number">{meeting.day}</span>
            <span><strong>{formatShortDate(meeting.date)}</strong><small>{meeting.host}</small></span>
            <span className="calendar-manager-place"><MapPin size={13} />{meeting.place}</span>
          </button>
        ))}
      </div>
      {/* key: al cambiar de día el formulario se reinicia con los datos de ese día */}
      {selected && <MeetingForm key={selected.day} meeting={selected} onSave={onSave} />}
    </div>
  )
}

export default function CalendarPage() {
  const { isAdmin } = useAuth()
  const { meetings, today, updateMeeting } = useNovenaData()

  return (
    <div className="page">
      <PageTitle
        eyebrow="CALENDARIO FAMILIAR"
        title="Los nueve encuentros"
        copy={isAdmin ? 'Selecciona un día para configurar sus datos. Las fechas van del 16 al 24 de diciembre.' : 'Consulta las fechas, lugares y responsables de cada noche.'}
        action={isAdmin ? <span className="admin-edit-label"><Check size={14} /> Modo administrador</span> : undefined}
      />
      {isAdmin ? <MeetingEditor meetings={meetings} onSave={updateMeeting} initialDay={today} /> : <ParticipantCalendar meetings={meetings} />}
    </div>
  )
}
