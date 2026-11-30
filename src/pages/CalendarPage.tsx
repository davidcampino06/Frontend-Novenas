import { useCallback, useEffect, useState } from 'react'
import { Check, Clock3, Map, MapPin, MessageCircle, MessageSquareText, Navigation, Pencil, Save, UserRound, Users, X } from 'lucide-react'
import { errorMessage } from '../api/client'
import { attendanceApi } from '../api/endpoints'
import type { AttendanceRecord, AttendanceStatus, Meeting, MeetingChanges } from '../api/types'
import SectionHeader from '../components/ui/SectionHeader'
import UserAvatar from '../components/ui/UserAvatar'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { formatShortDate, formatTime, todayISO } from '../utils/dates'
import { mapsUrl, meetingReminder, openSms, openWhatsApp, personalReminder } from '../utils/whatsapp'

const weekday = (date: string) => new Intl.DateTimeFormat('es-CO', { weekday: 'long', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))

const statusOptions: { status: AttendanceStatus; label: string; icon: typeof Check }[] = [
  { status: 'attending', label: 'Asistiré', icon: Check },
  { status: 'not_attending', label: 'No podré', icon: X },
  { status: 'pending', label: 'Aún no sé', icon: Clock3 },
]
const statusLabel: Record<AttendanceStatus, string> = { attending: 'Asistirá', not_attending: 'No asistirá', pending: 'Pendiente' }

function MeetingEditor({ meeting, onSave }: { meeting: Meeting; onSave: (changes: MeetingChanges) => Promise<void> }) {
  const [form, setForm] = useState<MeetingChanges>({ time: meeting.time, place: meeting.place, host: meeting.host, notes: meeting.notes, address: meeting.address })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const set = (key: keyof MeetingChanges) => (event: { target: { value: string } }) => setForm({ ...form, [key]: event.target.value })

  async function save() {
    setSaving(true)
    setMessage('')
    try {
      await onSave(form)
      setMessage('Guardado ✓')
    } catch (error) {
      setMessage(errorMessage(error, 'No se pudo guardar'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="editor">
      <p className="kicker"><Pencil size={13} /> Editar encuentro</p>
      <div className="form-grid">
        <label className="field"><span>Hora</span><div className="input"><Clock3 size={16} /><input type="time" value={form.time} onChange={set('time')} /></div></label>
        <label className="field"><span>Lugar</span><div className="input"><MapPin size={16} /><input maxLength={120} value={form.place} onChange={set('place')} placeholder="Casa de la abuela" /></div></label>
        <label className="field span-2"><span>Dirección <small>para Google Maps</small></span><div className="input"><Map size={16} /><input maxLength={200} value={form.address} onChange={set('address')} placeholder="Calle 18 # 25-30, barrio, Pasto" /></div></label>
        <label className="field span-2"><span>Responsable</span><div className="input"><UserRound size={16} /><input maxLength={120} value={form.host} onChange={set('host')} placeholder="Familia que recibe" /></div></label>
        <label className="field span-2"><span>Indicaciones</span><textarea maxLength={500} value={form.notes} onChange={set('notes')} placeholder="Qué llevar, dirección, parqueadero…" /></label>
      </div>
      <div className="editor-footer">
        <span className="muted">{message}</span>
        <button className="btn btn-gold" disabled={saving} onClick={save}><Save size={16} /> {saving ? 'Guardando…' : 'Guardar'}</button>
      </div>
    </div>
  )
}

function DayDetail({ meeting }: { meeting: Meeting }) {
  const { isAdmin } = useAuth()
  const { activeMembers, updateMeeting, setMyAttendance, summary, nights } = useNovenaData()
  const confirmed = summary.find((item) => item.day === meeting.day)?.attending ?? 0
  const [status, setStatus] = useState<AttendanceStatus>('pending')
  const [records, setRecords] = useState<AttendanceRecord[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      const mine = await attendanceApi.mine(meeting.day)
      setStatus(mine.status)
      if (isAdmin) setRecords((await attendanceApi.forDay(meeting.day)).attendance)
    } catch (err) {
      setError(errorMessage(err))
    }
  }, [meeting.day, isAdmin])

  // Cargar la asistencia del día seleccionado (dato del servidor).
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    void load()
  }, [load])

  async function choose(next: AttendanceStatus) {
    setBusy(true)
    setError('')
    try {
      await setMyAttendance(next, meeting.day)
      setStatus(next)
      if (isAdmin) setRecords((await attendanceApi.forDay(meeting.day)).attendance)
    } catch (err) {
      setError(errorMessage(err, 'No se pudo guardar tu respuesta.'))
    } finally {
      setBusy(false)
    }
  }

  const statusOf = (userId: string): AttendanceStatus => records.find((record) => record.userId === userId)?.status ?? 'pending'
  const attending = activeMembers.filter((member) => statusOf(member.id) === 'attending').length

  return (
    <article className="day-detail card">
      <div className="day-detail-head">
        <div className="day-badge"><small>Día</small><strong>{meeting.day}</strong></div>
        <div>
          <p className="kicker">{weekday(meeting.date)} · {formatShortDate(meeting.date)}</p>
          <h2 className="display-md">{meeting.place}</h2>
          <div className="meta">
            <span><Clock3 size={15} /> {formatTime(meeting.time)}</span>
            <span><UserRound size={15} /> {meeting.host}</span>
            <span><Users size={15} /> {confirmed} {confirmed === 1 ? 'confirmado' : 'confirmados'}</span>
          </div>
        </div>
      </div>
      {meeting.notes && <p className="notes">{meeting.notes}</p>}
      {(meeting.address || meeting.place !== 'Por definir') && (
        <a className="btn btn-ghost maps-btn" href={mapsUrl(meeting)} target="_blank" rel="noreferrer"><Navigation size={16} /> Cómo llegar{meeting.address ? ` · ${meeting.address}` : ''}</a>
      )}

      <div className="rsvp">
        <p className="kicker">¿Vas a acompañarnos?</p>
        <div className="segmented">
          {statusOptions.map(({ status: option, label, icon: Icon }) => (
            <button key={option} disabled={busy} className={`seg seg-${option} ${status === option ? 'selected' : ''}`} onClick={() => choose(option)}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
        {error && <p className="alert">{error}</p>}
      </div>

      <div className="share-strip">
        <div>
          <strong>Recuérdale a la familia</strong>
          <small>Envía los datos de este día y cuántos van por WhatsApp.</small>
        </div>
        <button className="btn btn-whatsapp" onClick={() => openWhatsApp(meetingReminder(meeting, confirmed))}><MessageCircle size={17} /> Enviar recordatorio</button>
      </div>

      {isAdmin && (
        <>
          <div className="attendance-list">
            <div className="list-head"><p className="kicker">Respuestas y recordatorios</p><span className="pill pill-attending">{attending} asistirán</span></div>
            <p className="muted small">Envía un recordatorio personal por WhatsApp o SMS a quien aún no responde.</p>
            {activeMembers.map((member) => {
              const memberStatus = statusOf(member.id)
              const text = personalReminder(member.name, meeting)
              return (
                <div className="row reminder-row" key={member.id}>
                  <span className="row-person"><UserAvatar name={member.name} avatar={member.avatar} size={34} nights={nights[member.id]} /><span className="row-name">{member.name}</span></span>
                  <span className={`pill pill-${memberStatus}`}>{statusLabel[memberStatus]}</span>
                  {member.phone && (
                    <span className="reminder-actions">
                      <button className="icon-pill wa" onClick={() => openWhatsApp(text, member.phone)} aria-label={`WhatsApp a ${member.name}`} title="WhatsApp"><MessageCircle size={16} /></button>
                      <button className="icon-pill sms" onClick={() => openSms(member.phone!, text)} aria-label={`SMS a ${member.name}`} title="SMS"><MessageSquareText size={16} /></button>
                    </span>
                  )}
                </div>
              )
            })}
          </div>
          <MeetingEditor key={meeting.day} meeting={meeting} onSave={(changes) => updateMeeting(meeting.day, changes)} />
        </>
      )}
    </article>
  )
}

export default function CalendarPage() {
  const { meetings, today, summary } = useNovenaData()
  const [selectedDay, setSelectedDay] = useState(today)
  const todayDate = todayISO()
  const selected = meetings.find((meeting) => meeting.day === selectedDay)

  return (
    <div className="page">
      <SectionHeader sectionKey="calendario" subtitle="Del 16 al 24 de diciembre. Toca un día para ver los detalles y confirmar si vas." />
      <div className="days-grid">
        {meetings.map((meeting) => {
          const past = meeting.date < todayDate
          const isToday = meeting.date === todayDate
          return (
            <button key={meeting.day} className={`day-card ${selectedDay === meeting.day ? 'selected' : ''} ${isToday ? 'today' : ''} ${past ? 'past' : ''}`} onClick={() => setSelectedDay(meeting.day)}>
              <span className="day-num">{meeting.day}</span>
              <span className="day-date">{formatShortDate(meeting.date)}</span>
              <span className="day-place">{meeting.place}</span>
              <span className="day-host">{meeting.host}</span>
              <span className="day-count"><Users size={12} /> {summary.find((item) => item.day === meeting.day)?.attending ?? 0}</span>
              {isToday && <span className="day-flag">Hoy</span>}
            </button>
          )
        })}
      </div>
      {selected && <DayDetail key={selected.day} meeting={selected} />}
    </div>
  )
}
