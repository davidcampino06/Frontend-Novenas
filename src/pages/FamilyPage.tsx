import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { errorMessage } from '../api/client'
import type { Role, User } from '../api/types'
import ShareButton from '../components/ShareButton'
import SectionHeader from '../components/ui/SectionHeader'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { initials } from '../utils/names'

export default function FamilyPage() {
  const { user, isAdmin } = useAuth()
  const { members, activeMembers, updateMember } = useNovenaData()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const list = isAdmin ? members : activeMembers
  const adminCount = members.filter((member) => member.role === 'admin').length

  async function apply(member: User, changes: { active?: boolean; role?: Role }) {
    if (changes.active === false && !window.confirm(`¿Desactivar a ${member.name}? Ya no podrá entrar a la app.`)) return
    setBusyId(member.id)
    setError('')
    try {
      await updateMember(member.id, changes)
    } catch (err) {
      setError(errorMessage(err, 'No se pudo actualizar.'))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="page">
      <SectionHeader sectionKey="familia" subtitle={`${activeMembers.length} personas ya están en la novena.`} action={<ShareButton />} />

      {isAdmin && <p className="center muted"><ShieldCheck size={15} /> Eres administrador · {adminCount} de 2 administradores</p>}

      <div className="members">
        {list.map((member) => (
          <div key={member.id} className={`member card ${member.active ? '' : 'inactive'}`}>
            <span className={`member-avatar ${member.role === 'admin' ? 'admin' : ''}`}>{initials(member.name)}</span>
            <strong>{member.name}{member.id === user?.id ? ' (tú)' : ''}</strong>
            <span className={`pill ${member.role === 'admin' ? 'pill-gold' : 'pill-pending'}`}>{member.role === 'admin' ? 'Administrador' : 'Participante'}</span>
            {member.phone && <small className="muted">{member.phone}</small>}
            {!member.active && <small className="muted">Cuenta desactivada</small>}
            {isAdmin && member.id !== user?.id && (
              <div className="member-actions">
                <button className="btn btn-ghost btn-sm" disabled={busyId === member.id} onClick={() => apply(member, { active: !member.active })}>{member.active ? 'Desactivar' : 'Activar'}</button>
                <button className="btn btn-ghost btn-sm" disabled={busyId === member.id} onClick={() => apply(member, { role: member.role === 'admin' ? 'participant' : 'admin' })}>{member.role === 'admin' ? 'Quitar admin' : 'Hacer admin'}</button>
              </div>
            )}
          </div>
        ))}
      </div>
      {error && <p className="alert">{error}</p>}
    </div>
  )
}
