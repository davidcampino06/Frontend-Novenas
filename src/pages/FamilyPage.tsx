import { useState } from 'react'
import { Link } from 'react-router'
import { DatabaseBackup, KeyRound, Megaphone, MessageCircle, Send, ShieldCheck, Sparkles, Trash2 } from 'lucide-react'
import { errorMessage } from '../api/client'
import { backupApi, pushApi, usersApi } from '../api/endpoints'
import type { Role, User } from '../api/types'
import ShareButton from '../components/ShareButton'
import SectionHeader from '../components/ui/SectionHeader'
import UserAvatar from '../components/ui/UserAvatar'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'
import { openWhatsApp, passwordMessage, registrationInvite } from '../utils/whatsapp'

function BroadcastCard() {
  const [title, setTitle] = useState('🎄 Aviso de la novena')
  const [body, setBody] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  async function send() {
    setBusy(true)
    setMessage('')
    try {
      const { sent } = await pushApi.broadcast(title, body)
      setMessage(sent ? `Enviado a ${sent} ${sent === 1 ? 'dispositivo' : 'dispositivos'} ✓` : 'Nadie ha activado los recordatorios todavía.')
      setBody('')
    } catch (error) {
      setMessage(errorMessage(error, 'No se pudo enviar'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card broadcast">
      <p className="kicker"><Megaphone size={13} /> Aviso a toda la familia</p>
      <p className="muted small">Llega como notificación al celular de quienes activaron los recordatorios.</p>
      <div className="form-grid">
        <label className="field"><span>Título</span><div className="input"><input maxLength={60} value={title} onChange={(event) => setTitle(event.target.value)} /></div></label>
        <label className="field"><span>Mensaje</span><div className="input"><input maxLength={160} value={body} onChange={(event) => setBody(event.target.value)} placeholder="Hoy llevamos buñuelos 😋" /></div></label>
      </div>
      <div className="editor-footer">
        <span className="muted">{message}</span>
        <button className="btn btn-gold" disabled={busy || !title.trim() || !body.trim()} onClick={send}><Send size={16} /> Enviar aviso</button>
      </div>
    </div>
  )
}

function BackupCard() {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  async function download() {
    setBusy(true)
    setMessage('')
    try {
      const data = await backupApi.download()
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `novena-respaldo-${new Date().toISOString().slice(0, 10)}.json`
      link.click()
      URL.revokeObjectURL(url)
      setMessage(`Respaldo descargado ✓ (${data.tables.users.length} integrantes)`)
    } catch (error) {
      setMessage(errorMessage(error, 'No se pudo descargar el respaldo.'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card broadcast">
      <p className="kicker"><DatabaseBackup size={13} /> Respaldo</p>
      <p className="muted small">Descarga una copia de todo: integrantes, días, asistencias, cuota y bingos. Guárdala en privado; sirve para recuperar los datos si algo falla. Lo ideal: una vez por semana y antes del 16 de diciembre.</p>
      <div className="editor-footer">
        <span className="muted">{message}</span>
        <button className="btn btn-gold" disabled={busy} onClick={download}><DatabaseBackup size={16} /> {busy ? 'Preparando…' : 'Descargar respaldo'}</button>
      </div>
    </div>
  )
}

export default function FamilyPage() {
  const { user, isAdmin } = useAuth()
  const { members, activeMembers, updateMember, removeMember, nights } = useNovenaData()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [reset, setReset] = useState<{ member: User; password: string } | null>(null)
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

  function resetPassword(member: User) {
    if (!window.confirm(`¿Darle una contraseña nueva a ${member.name}?\n\nLa que tenía dejará de funcionar. Te mostraremos la nueva para que se la envíes.`)) return
    void run(member, async () => {
      const { password } = await usersApi.resetPassword(member.id)
      setReset({ member, password })
      // El servidor la reactiva; reflejamos ese cambio en la lista sin recargar la página.
      if (!member.active) await updateMember(member.id, { active: true })
    })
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
            <UserAvatar name={member.name} avatar={member.avatar} size={84} nights={nights[member.id]} className={member.role === 'admin' ? 'ring-gold' : ''} />
            <strong className="member-name">{member.name}{member.id === user?.id ? ' (tú)' : ''}</strong>
            <span className={`pill ${member.role === 'admin' ? 'pill-gold' : 'pill-pending'}`}>{member.role === 'admin' ? 'Administrador' : 'Participante'}</span>
            {member.phone && <small className="muted">{member.phone}</small>}
            {!member.active && <small className="muted">Cuenta desactivada</small>}
            {reset?.member.id === member.id && (
              <div className="reset-box">
                <small>Contraseña temporal</small>
                <strong className="reset-code">{reset.password}</strong>
                <small className="muted">Envíasela y dile que la cambie en Perfil.</small>
                <div className="member-actions">
                  {member.phone && <button className="btn btn-whatsapp btn-sm" onClick={() => openWhatsApp(passwordMessage(member.name, reset.password), member.phone)}><MessageCircle size={14} /> Enviar por WhatsApp</button>}
                  <button className="btn btn-ghost btn-sm" onClick={() => setReset(null)}>Listo</button>
                </div>
              </div>
            )}
            {isAdmin && member.id !== user?.id && (
              <div className="member-actions">
                <button className="btn btn-ghost btn-sm" disabled={busyId === member.id} onClick={() => apply(member, { active: !member.active })}>{member.active ? 'Desactivar' : 'Activar'}</button>
                <button className="btn btn-ghost btn-sm" disabled={busyId === member.id} onClick={() => apply(member, { role: member.role === 'admin' ? 'participant' : 'admin' })}>{member.role === 'admin' ? 'Quitar admin' : 'Hacer admin'}</button>
                <button className="btn btn-ghost btn-sm" disabled={busyId === member.id} onClick={() => resetPassword(member)}><KeyRound size={14} /> Nueva contraseña</button>
                <button className="btn btn-danger btn-sm" disabled={busyId === member.id} onClick={() => remove(member)}><Trash2 size={14} /> Eliminar</button>
              </div>
            )}
          </div>
        ))}
      </div>
      {error && <p className="alert">{error}</p>}
      {isAdmin && <BroadcastCard />}
      {isAdmin && <BackupCard />}
    </div>
  )
}
