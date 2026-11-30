import AttendanceOverview from '../components/family/AttendanceOverview'
import AttendancePanel from '../components/family/AttendancePanel'
import BingoPanel from '../components/family/BingoPanel'
import FeeManager from '../components/family/FeeManager'
import MemberPermissions from '../components/family/MemberPermissions'
import RegisteredMembers from '../components/family/RegisteredMembers'
import PageTitle from '../components/PageTitle'
import ShareButton from '../components/ShareButton'
import { useAuth } from '../context/AuthContext'
import { useNovenaData } from '../context/NovenaDataContext'

export default function FamilyPage() {
  const { user, isAdmin } = useAuth()
  const data = useNovenaData()

  return (
    <div className="page">
      <PageTitle eyebrow="GESTIÓN FAMILIAR" title="Mi familia" copy="Integrantes, asistencia, cuotas y ahorro de la novena." action={<ShareButton />} />
      {isAdmin && <MemberPermissions members={data.members} currentUserId={user!.id} onUpdate={data.updateMember} />}
      <RegisteredMembers members={data.activeMembers} />
      <AttendancePanel day={data.today} status={data.myAttendance} onChange={data.setMyAttendance} />
      {isAdmin && <AttendanceOverview day={data.today} members={data.activeMembers} records={data.attendanceRecords} />}
      {/* key: si el valor cambia en el servidor, el campo se reinicia con el valor nuevo */}
      <FeeManager key={data.fees.amount} members={data.activeMembers} fees={data.fees} canEdit={isAdmin} onAmountSave={data.setFeeAmount} onPaymentChange={data.setFeePayment} />
      {isAdmin && <BingoPanel bingos={data.bingos} onAdd={data.addBingo} onDelete={data.deleteBingo} />}
    </div>
  )
}
