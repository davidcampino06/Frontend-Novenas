import { useState } from 'react'
import { Link } from 'react-router'
import { MessageCircle, ShieldCheck, Sparkles, Trash2 } from 'lucide-react'
import { errorMessage } from '../api/client'
import type { Role, User } from '../api/types'
import ShareButton from '../components/ShareButton'
import SectionHeader from '../components/ui/SectionHeader'
import UserAvatar from '../components/ui/UserAvatar'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { openWhatsApp, registrationInvite } from '../utils/whatsapp'

export default function FamilyPage() {
  const { user, isAdmin } = useAuth()
  const { members, activeMembers, updateMember, removeMember } = useNovenaData()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const list = isAdmin ? members : activeMembers
  const adminCount = members.filter((member) => member.role === 'admin').length

  async function run(member: User, action: () => Promise<void>) {
    setBusyId(member.id)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(errorMessage(err, 'No se pudo completar la acción.'))
    } finally {
      setBusyId(null)
    }
  }

  function apply(member: User, changes: { active?: boolean; role?: Role }) {
    if (changes.active === false && !window.confirm(`¿Desactivar a ${member.name}? Ya no podrá entrar, pero sus datos se conservan.`)) return
    void run(member, () => updateMember(member.id, changes))
  }

  function remove(member: User) {
    if (!window.confirm(`¿Eliminar a ${member.name} de la novena?\n\nSe borrarán su cuenta, sus asistencias y su registro de pago. Esta acción no se puede deshacer.`)) return
    void run(member, () => removeMember(member.id))
  }

  return (
    <div className="page">
      <SectionHeader
        sectionKey="familia"
        subtitle={`${activeMembers.length} ${activeMembers.length === 1 ? 'persona está' : 'personas están'} en la novena.`}
        action={
          <div className="actions-row">
            <button className="btn btn-whatsapp" onClick={() => openWhatsApp(registrationInvite())}><MessageCircle size={17} /> Invitar por WhatsApp</button>
            <ShareButton />
            <Link className="btn btn-ghost" to="/perfil"><Sparkles size={16} /> Mi avatar</Link>
          </div>
        }
      />

      {isAdmin && <p className="center muted"><ShieldCheck size={15} /> Eres administrador · {adminCount} de 2 administradores</p>}

      <div className="members">
        {list.map((member) => (
          <div key={member.id} className={`member card ${member.active ? '' : 'inactive'}`}>
            <UserAvatar name={member.name} avatar={member.avatar} size={76} className={member.role === 'admin' ? 'ring-gold' : ''} />
            <strong className="member-name">{member.name}{member.id === user?.id ? ' (tú)' : ''}</strong>
            <span className={`pill ${member.role === 'admin' ? 'pill-gold' : 'pill-pending'}`}>{member.role === 'admin' ? 'Administrador' : 'Participante'}</span>
            {member.phone && <small className="muted">{member.phone}</small>}
            {!member.active && <small className="muted">Cuenta desactivada</small>}
            {isAdmin && member.id !== user?.id && (
              <div className="member-actions">
                <button className="btn btn-ghost btn-sm" disabled={busyId === member.id} onClick={() => apply(member, { active: !member.active })}>{member.active ? 'Desactivar' : 'Activar'}</button>
                <button className="btn btn-ghost btn-sm" disabled={busyId === member.id} onClick={() => apply(member, { role: member.role === 'admin' ? 'participant' : 'admin' })}>{member.role === 'admin' ? 'Quitar admin' : 'Hacer admin'}</button>
                <button className="btn btn-danger btn-sm" disabled={busyId === member.id} onClick={() => remove(member)}><Trash2 size={14} /> Eliminar</button>
              </div>
            )}
          </div>
        ))}
      </div>
      {error && <p className="alert">{error}</p>}
    </div>
  )
}
