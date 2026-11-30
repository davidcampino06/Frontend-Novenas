import { useState } from 'react'
import { Check, CircleDollarSign, Save } from 'lucide-react'
import { errorMessage } from '../../api/client'
import type { Fees, User } from '../../api/types'
import { formatMoney } from '../../utils/dates'

type FeeManagerProps = {
  members: User[]
  fees: Fees
  canEdit: boolean
  onAmountSave: (amount: number) => Promise<void>
  onPaymentChange: (userId: string, paid: boolean) => Promise<void>
}

export default function FeeManager({ members, fees, canEdit, onAmountSave, onPaymentChange }: FeeManagerProps) {
  const [amount, setAmount] = useState(String(fees.amount))
  const [saving, setSaving] = useState(false)
  const [busyUserId, setBusyUserId] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  const paidCount = members.filter((member) => fees.paidUserIds.includes(member.id)).length
  const pendingTotal = Math.max(members.length - paidCount, 0) * fees.amount

  async function saveAmount() {
    setSaving(true)
    setMessage('')
    try {
      await onAmountSave(Number(amount))
      setMessage('Valor actualizado')
    } catch (error) {
      setMessage(errorMessage(error, 'No se pudo actualizar'))
    } finally {
      setSaving(false)
    }
  }

  async function togglePayment(userId: string, paid: boolean) {
    setBusyUserId(userId)
    setMessage('')
    try {
      await onPaymentChange(userId, paid)
    } catch (error) {
      setMessage(errorMessage(error, 'No se pudo registrar el pago'))
    } finally {
      setBusyUserId(null)
    }
  }

  return (
    <section className="fee-manager panel">
      <div className="fee-manager-heading">
        <div>
          <p className="eyebrow">CENA DE NOCHEBUENA</p>
          <h3>Cuota familiar</h3>
          <p>{canEdit ? 'Configura el valor por persona y registra los pagos.' : 'Consulta el valor de la cuota y quién ya la entregó.'}</p>
        </div>
        <div className="fee-total-badge"><CircleDollarSign size={17} /><strong>{formatMoney(paidCount * fees.amount)}</strong><small>recaudado</small></div>
      </div>
      <div className="fee-config">
        <label>
          <span>Valor por persona</span>
          <div className="fee-amount-input"><b>$</b><input type="number" min="1" step="1000" disabled={!canEdit} value={amount} onChange={(event) => setAmount(event.target.value)} /></div>
        </label>
        {canEdit && <button className="primary-button" disabled={saving || Number(amount) === fees.amount} onClick={saveAmount}><Save size={15} /> {saving ? 'Guardando...' : 'Guardar valor'}</button>}
        {message && <small className="fee-message">{message}</small>}
      </div>
      <div className="fee-manager-summary">
        <span><strong>{paidCount}</strong> de {members.length} pagos registrados</span>
        <span>Total pendiente: <strong>{formatMoney(pendingTotal)}</strong></span>
      </div>
      <div className="fee-members">
        {members.map((member) => {
          const paid = fees.paidUserIds.includes(member.id)
          return (
            <button className="fee-member" disabled={!canEdit || busyUserId === member.id} key={member.id} onClick={() => togglePayment(member.id, !paid)}>
              <span className={`fee-checkbox ${paid ? 'checked' : ''}`}>{paid && <Check size={13} />}</span>
              <span><strong>{member.name}</strong><small>{member.role === 'admin' ? 'Administrador' : 'Participante'} · {paid ? 'Cuota entregada' : 'Pendiente'}</small></span>
              <b className={paid ? 'paid-label' : ''}>{paid ? 'Pagó' : 'Pendiente'}</b>
            </button>
          )
        })}
      </div>
    </section>
  )
}
