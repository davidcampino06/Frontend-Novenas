import { useState } from 'react'
import { Check, Save } from 'lucide-react'
import { errorMessage } from '../api/client'
import SectionHeader from '../components/ui/SectionHeader'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { formatMoney } from '../utils/dates'
import UserAvatar from '../components/ui/UserAvatar'

function AmountEditor({ amount, onSave }: { amount: number; onSave: (value: number) => Promise<void> }) {
  const [value, setValue] = useState(String(amount))
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  async function save() {
    setSaving(true)
    setMessage('')
    try {
      await onSave(Number(value))
      setMessage('Valor actualizado ✓')
    } catch (error) {
      setMessage(errorMessage(error, 'No se pudo actualizar'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="inline-editor">
      <label className="field">
        <span>Valor por persona</span>
        <div className="input"><b>$</b><input type="number" min="1" step="1000" value={value} onChange={(event) => setValue(event.target.value)} /></div>
      </label>
      <button className="btn btn-gold" disabled={saving || Number(value) === amount} onClick={save}><Save size={16} /> {saving ? 'Guardando…' : 'Guardar'}</button>
      {message && <span className="muted">{message}</span>}
    </div>
  )
}

export default function FeesPage() {
  const { isAdmin } = useAuth()
  const { activeMembers, fees, setFeeAmount, setFeePayment } = useNovenaData()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const paid = activeMembers.filter((member) => fees.paidUserIds.includes(member.id))
  const collected = paid.length * fees.amount
  const expected = activeMembers.length * fees.amount
  const percent = expected ? Math.round((collected / expected) * 100) : 0

  async function toggle(userId: string, isPaid: boolean) {
    setBusyId(userId)
    setError('')
    try {
      await setFeePayment(userId, !isPaid)
    } catch (err) {
      setError(errorMessage(err, 'No se pudo registrar el pago'))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="page">
      <SectionHeader sectionKey="cuota" subtitle={`${formatMoney(fees.amount)} por persona para la cena de Nochebuena.`} />

      <div className="stat-band">
        <div className="stat-big"><small>Recaudado</small><strong>{formatMoney(collected)}</strong></div>
        <div className="stat-big"><small>Pendiente</small><strong>{formatMoney(expected - collected)}</strong></div>
        <div className="stat-big"><small>Pagaron</small><strong>{paid.length}<span>/{activeMembers.length}</span></strong></div>
      </div>
      <div className="progress progress-lg"><span style={{ width: `${percent}%` }} /></div>
      <p className="center muted">{percent}% de la meta</p>

      {isAdmin && <div className="card"><AmountEditor key={fees.amount} amount={fees.amount} onSave={setFeeAmount} /></div>}

      <div className="card">
        <div className="list-head"><p className="kicker">{isAdmin ? 'Toca para marcar quién pagó' : '¿Quién ya pagó?'}</p></div>
        <div className="people">
          {activeMembers.map((member) => {
            const isPaid = fees.paidUserIds.includes(member.id)
            return (
              <button key={member.id} className={`person ${isPaid ? 'paid' : ''}`} disabled={!isAdmin || busyId === member.id} onClick={() => toggle(member.id, isPaid)}>
                <span className="person-avatar-wrap"><UserAvatar name={member.name} avatar={member.avatar} size={40} />{isPaid && <span className="paid-check"><Check size={11} strokeWidth={3} /></span>}</span>
                <span className="person-name">{member.name}</span>
                <span className={`pill ${isPaid ? 'pill-attending' : 'pill-pending'}`}>{isPaid ? 'Pagó' : 'Pendiente'}</span>
              </button>
            )
          })}
        </div>
        {error && <p className="alert">{error}</p>}
      </div>
    </div>
  )
}
