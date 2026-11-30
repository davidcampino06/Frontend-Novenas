import { useState } from 'react'
import { ShieldCheck, UserCog } from 'lucide-react'
import { errorMessage } from '../../api/client'
import type { Role, User } from '../../api/types'
import { initials } from '../../utils/names'

type MemberPermissionsProps = {
  members: User[]
  currentUserId: string
  onUpdate: (id: string, changes: { active?: boolean; role?: Role }) => Promise<void>
}

const tones = ['green', 'rose', 'gold', 'blue', 'pink']

/** Panel solo para administradores: activar/desactivar integrantes y cambiar roles. */
export default function MemberPermissions({ members, currentUserId, onUpdate }: MemberPermissionsProps) {
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const adminCount = members.filter((member) => member.role === 'admin').length

  async function apply(member: User, changes: { active?: boolean; role?: Role }) {
    if (changes.active === false && !window.confirm(`¿Desactivar a ${member.name}? Ya no podrá entrar a la app.`)) return
    setBusyId(member.id)
    setError('')
    try {
      await onUpdate(member.id, changes)
    } catch (err) {
      setError(errorMessage(err, 'No se pudo actualizar el integrante.'))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <section className="admin-panel">
      <div className="admin-panel-heading">
        <div>
          <p className="eyebrow">SOLO ADMINISTRADORES</p>
          <h2>Permisos de la familia</h2>
          <p>Activa o desactiva cuentas y define quién administra la novena.</p>
        </div>
        <div className="admin-shield"><ShieldCheck size={23} /></div>
      </div>
      <div className="admin-members">
        <div className="admin-members-title"><UserCog size={17} /><strong>Integrantes</strong><span>{adminCount} de 2 administradores</span></div>
        {members.map((member, index) => (
          <div className="admin-member" key={member.id}>
            <div className={`avatar avatar-${tones[index % tones.length]}`}>{initials(member.name)}</div>
            <div>
              <strong>{member.name}{member.id === currentUserId ? ' (tú)' : ''}</strong>
              <small>{member.role === 'admin' ? 'Administrador' : 'Participante'} · {member.active ? 'Activo' : 'Desactivado'}{member.phone ? ` · ${member.phone}` : ''}</small>
            </div>
            {member.id !== currentUserId && (
              <div className="admin-member-actions">
                <button disabled={busyId === member.id} onClick={() => apply(member, { active: !member.active })}>{member.active ? 'Desactivar' : 'Activar'}</button>
                <button disabled={busyId === member.id} onClick={() => apply(member, { role: member.role === 'admin' ? 'participant' : 'admin' })}>{member.role === 'admin' ? 'Hacer participante' : 'Hacer admin'}</button>
              </div>
            )}
          </div>
        ))}
        {error && <p className="auth-error">{error}</p>}
      </div>
    </section>
  )
}
