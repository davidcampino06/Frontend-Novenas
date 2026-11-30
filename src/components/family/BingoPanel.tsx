import { useState, type FormEvent } from 'react'
import { CalendarDays, CircleDollarSign, Plus, Trash2 } from 'lucide-react'
import { errorMessage } from '../../api/client'
import type { Bingo, NewBingo } from '../../api/types'
import { formatMoney, formatShortDate, todayISO } from '../../utils/dates'

type BingoPanelProps = { bingos: Bingo[]; onAdd: (data: NewBingo) => Promise<void>; onDelete: (id: string) => Promise<void> }

const emptyForm = () => ({ number: '', date: todayISO(), amount: '', notes: '' })

export default function BingoPanel({ bingos, onAdd, onDelete }: BingoPanelProps) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const total = bingos.reduce((sum, bingo) => sum + bingo.amount, 0)
  const update = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }))

  async function submit(event: FormEvent) {
    event.preventDefault()
    setError('')
    setSaving(true)
    try {
      await onAdd({ number: form.number, date: form.date, amount: Number(form.amount), notes: form.notes })
      setForm(emptyForm())
    } catch (err) {
      setError(errorMessage(err, 'No se pudo guardar el bingo.'))
    } finally {
      setSaving(false)
    }
  }

  async function remove(bingo: Bingo) {
    if (!window.confirm(`¿Eliminar "${bingo.number}" (${formatMoney(bingo.amount)})? Esta acción no se puede deshacer.`)) return
    setError('')
    try {
      await onDelete(bingo.id)
    } catch (err) {
      setError(errorMessage(err, 'No se pudo eliminar el bingo.'))
    }
  }

  return (
    <section className="bingo-manager panel">
      <div className="bingo-manager-heading">
        <div><p className="eyebrow">AHORRO FAMILIAR</p><h3>Registrar bingo</h3><p>Ingresa lo recaudado en cada bingo.</p></div>
        <div className="bingo-total-badge"><CircleDollarSign size={18} /><strong>{formatMoney(total)}</strong><small>acumulado</small></div>
      </div>
      <form className="bingo-form" onSubmit={submit}>
        <label><span>Número</span><input required maxLength={40} value={form.number} onChange={(event) => update('number', event.target.value)} placeholder="Bingo 1" /></label>
        <label><span>Fecha</span><div className="bingo-input-icon"><CalendarDays size={15} /><input required type="date" value={form.date} onChange={(event) => update('date', event.target.value)} /></div></label>
        <label><span>Valor recaudado</span><input required min="1" step="1" type="number" value={form.amount} onChange={(event) => update('amount', event.target.value)} placeholder="50000" /></label>
        <label className="bingo-notes"><span>Observaciones <small>Opcional</small></span><input maxLength={300} value={form.notes} onChange={(event) => update('notes', event.target.value)} placeholder="Venta de cartones, premios..." /></label>
        <button className="primary-button" disabled={saving}><Plus size={16} /> {saving ? 'Guardando...' : 'Guardar bingo'}</button>
      </form>
      {error && <p className="auth-error">{error}</p>}
      <div className="bingo-history">
        <div className="bingo-history-title"><strong>Historial de bingos</strong><span>{bingos.length} registrados</span></div>
        {bingos.length === 0 ? (
          <p className="bingo-empty">Todavía no hay registros. El primer bingo que guardes aparecerá aquí.</p>
        ) : (
          bingos
            .slice()
            .reverse()
            .map((bingo) => (
              <div className="bingo-history-row" key={bingo.id}>
                <div><strong>{bingo.number}</strong><span>{formatShortDate(bingo.date)}{bingo.notes ? ` · ${bingo.notes}` : ''}</span></div>
                <strong>{formatMoney(bingo.amount)}</strong>
                <button className="icon-button" onClick={() => remove(bingo)} aria-label={`Eliminar ${bingo.number}`}><Trash2 size={15} /></button>
              </div>
            ))
        )}
      </div>
    </section>
  )
}
