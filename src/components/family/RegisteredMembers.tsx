import { ShieldCheck, UserRound, Users } from 'lucide-react'
import type { User } from '../../api/types'
import { initials } from '../../utils/names'

export default function RegisteredMembers({ members }: { members: User[] }) {
  return (
    <section className="registered-members panel">
      <div className="panel-heading">
        <div><p className="eyebrow">FAMILIA</p><h3>Personas registradas</h3></div>
        <span className="registered-count"><Users size={14} /> {members.length}</span>
      </div>
      {members.length === 0 ? (
        <div className="registered-empty"><UserRound size={22} /><span>Todavía no hay personas registradas.</span></div>
      ) : (
        <div className="registered-list">
          {members.map((member) => (
            <div className="registered-member" key={member.id}>
              <div className={`registered-avatar ${member.role === 'admin' ? 'admin' : ''}`}>{initials(member.name)}</div>
              <div>
                <strong>{member.name}</strong>
                {member.phone && <small>{member.phone}</small>}
              </div>
              <span className={`registered-role ${member.role}`}>
                {member.role === 'admin' ? <ShieldCheck size={12} /> : <UserRound size={12} />}
                {member.role === 'admin' ? 'Administrador' : 'Participante'}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
