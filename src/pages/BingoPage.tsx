import { useState, type FormEvent } from 'react'
import { CalendarDays, Plus, Save, Target, Trash2 } from 'lucide-react'
import { errorMessage } from '../api/client'
import type { Bingo } from '../api/types'
import SectionHeader from '../components/ui/SectionHeader'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { formatMoney, formatShortDate, todayISO } from '../utils/dates'

const emptyForm = () => ({ number: '', date: todayISO(), amount: '', notes: '' })

function Ring({ percent }: { percent: number }) {
  const radius = 70
  const circumference = 2 * Math.PI * radius
  return (
    <svg className="ring" viewBox="0 0 180 180" aria-hidden="true">
      <circle cx="90" cy="90" r={radius} className="ring-track" />
      <circle cx="90" cy="90" r={radius} className="ring-value" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - Math.min(percent, 100) / 100)} />
    </svg>
  )
}

function GoalEditor({ goal, onSave }: { goal: number; onSave: (value: number) => Promise<void> }) {
  const [value, setValue] = useState(String(goal))
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  async function save() {
    setSaving(true)
    setMessage('')
    try {
      await onSave(Number(value))
      setMessage('Meta actualizada ✓')
    } catch (error) {
      setMessage(errorMessage(error, 'No se pudo actualizar'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="inline-editor">
      <label className="field">
        <span><Target size={13} /> Meta de ahorro de la familia</span>
        <div className="input"><b>$</b><input type="number" min="1" step="10000" value={value} onChange={(event) => setValue(event.target.value)} /></div>
      </label>
      <button className="btn btn-gold" disabled={saving || Number(value) === goal || Number(value) <= 0} onClick={save}><Save size={16} /> {saving ? 'Guardando…' : 'Guardar meta'}</button>
      {message && <span className="muted">{message}</span>}
    </div>
  )
}

export default function BingoPage() {
  const { isAdmin } = useAuth()
  const { bingos, bingoTotal, bingoGoal, addBingo, deleteBingo, setBingoGoal } = useNovenaData()
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const percent = Math.round((bingoTotal / bingoGoal) * 100)
  const update = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }))

  async function submit(event: FormEvent) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      await addBingo({ number: form.number, date: form.date, amount: Number(form.amount), notes: form.notes })
      setForm(emptyForm())
    } catch (err) {
      setError(errorMessage(err, 'No se pudo guardar el bingo.'))
    } finally {
      setSaving(false)
    }
  }

  async function remove(bingo: Bingo) {
    if (!window.confirm(`¿Eliminar "${bingo.number}" (${formatMoney(bingo.amount)})? No se puede deshacer.`)) return
    try {
      await deleteBingo(bingo.id)
    } catch (err) {
      setError(errorMessage(err, 'No se pudo eliminar.'))
    }
  }

  return (
    <div className="page">
      <SectionHeader sectionKey="bingo" subtitle="Lo que vamos recogiendo en cada bingo para la familia." />

      <div className="bingo-hero card">
        <div className="ring-wrap">
          <Ring percent={percent} />
          <div className="ring-label"><strong>{Math.min(percent, 100)}%</strong><small>de la meta</small></div>
        </div>
        <div className="bingo-numbers">
          <div className="stat-big"><small>Acumulado</small><strong>{formatMoney(bingoTotal)}</strong></div>
          <div className="stat-big"><small>Meta familiar</small><strong>{formatMoney(bingoGoal)}</strong></div>
          <div className="stat-big"><small>Bingos</small><strong>{bingos.length}</strong></div>
        </div>
      </div>

      {isAdmin && <div className="card"><GoalEditor key={bingoGoal} goal={bingoGoal} onSave={setBingoGoal} /></div>}

      {isAdmin && (
        <form className="card bingo-form" onSubmit={submit}>
          <p className="kicker"><Plus size={13} /> Registrar bingo</p>
          <div className="form-grid four">
            <label className="field"><span>Nombre</span><div className="input"><input required maxLength={40} value={form.number} onChange={(event) => update('number', event.target.value)} placeholder="Bingo 1" /></div></label>
            <label className="field"><span>Fecha</span><div className="input"><CalendarDays size={16} /><input required type="date" value={form.date} onChange={(event) => update('date', event.target.value)} /></div></label>
            <label className="field"><span>Recaudado</span><div className="input"><b>$</b><input required type="number" min="1" value={form.amount} onChange={(event) => update('amount', event.target.value)} placeholder="50000" /></div></label>
            <label className="field"><span>Notas <small>opcional</small></span><div className="input"><input maxLength={300} value={form.notes} onChange={(event) => update('notes', event.target.value)} placeholder="Cartones, premios…" /></div></label>
          </div>
          {error && <p className="alert">{error}</p>}
          <button className="btn btn-gold" disabled={saving}><Plus size={17} /> {saving ? 'Guardando…' : 'Guardar bingo'}</button>
        </form>
      )}

      <div className="card">
        <div className="list-head"><p className="kicker">Historial</p><span className="muted">{bingos.length} registrados</span></div>
        {bingos.length === 0 ? (
          <p className="empty">🎟️ Todavía no hay bingos. {isAdmin ? 'Registra el primero arriba.' : ''}</p>
        ) : (
          bingos
            .slice()
            .reverse()
            .map((bingo) => (
              <div className="row bingo-row" key={bingo.id}>
                <div className="ticket">#{bingo.number.replace(/\D/g, '') || '★'}</div>
                <div className="row-main"><strong>{bingo.number}</strong><small>{formatShortDate(bingo.date)}{bingo.notes ? ` · ${bingo.notes}` : ''}</small></div>
                <strong className="money">{formatMoney(bingo.amount)}</strong>
                {isAdmin && <button className="icon-btn" onClick={() => remove(bingo)} aria-label={`Eliminar ${bingo.number}`}><Trash2 size={16} /></button>}
              </div>
            ))
        )}
      </div>
    </div>
  )
}
