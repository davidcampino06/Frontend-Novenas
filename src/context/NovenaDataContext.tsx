import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { attendanceApi, bingosApi, feesApi, meetingsApi, usersApi } from '../api/endpoints'
import type { AttendanceRecord, AttendanceStatus, Bingo, Fees, Meeting, MeetingChanges, NewBingo, Role, User } from '../api/types'
import { currentNovenaDay } from '../utils/dates'
import { useAuth } from './AuthContext'

type NovenaData = {
  loading: boolean
  loadError: string
  today: number
  members: User[]
  activeMembers: User[]
  meetings: Meeting[]
  fees: Fees
  bingos: Bingo[]
  bingoTotal: number
  myAttendance: AttendanceStatus
  attendanceRecords: AttendanceRecord[]
  reload: () => Promise<void>
  updateMember: (id: string, changes: { active?: boolean; role?: Role }) => Promise<void>
  updateMeeting: (day: number, changes: MeetingChanges) => Promise<void>
  setMyAttendance: (status: AttendanceStatus, day?: number) => Promise<void>
  setFeeAmount: (amount: number) => Promise<void>
  setFeePayment: (userId: string, paid: boolean) => Promise<void>
  addBingo: (data: NewBingo) => Promise<void>
  deleteBingo: (id: string) => Promise<void>
}

const NovenaDataContext = createContext<NovenaData | null>(null)

/** Carga y guarda en un solo lugar los datos que comparten todas las páginas. */
export function NovenaDataProvider({ children }: { children: ReactNode }) {
  const { user, isAdmin } = useAuth()
  const today = currentNovenaDay()
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [members, setMembers] = useState<User[]>([])
  const [meetings, setMeetings] = useState<Meeting[]>([])
  const [fees, setFees] = useState<Fees>({ amount: 0, paidUserIds: [] })
  const [bingos, setBingos] = useState<Bingo[]>([])
  const [myAttendance, setMyAttendanceState] = useState<AttendanceStatus>('pending')
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([])

  const refreshAttendance = useCallback(async () => {
    if (!isAdmin) return
    const { attendance } = await attendanceApi.forDay(today)
    setAttendanceRecords(attendance)
  }, [isAdmin, today])

  const load = useCallback(async () => {
    if (!user) return
    try {
      const [usersResult, meetingsResult, feesResult, bingosResult, mine] = await Promise.all([usersApi.list(), meetingsApi.list(), feesApi.get(), bingosApi.list(), attendanceApi.mine(today)])
      setMembers(usersResult.users)
      setMeetings(meetingsResult.meetings)
      setFees(feesResult.fees)
      setBingos(bingosResult.bingos)
      setMyAttendanceState(mine.status)
      await refreshAttendance()
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'No se pudieron cargar los datos.')
    } finally {
      setLoading(false)
    }
  }, [user, today, refreshAttendance])

  // Cargar datos del servidor al entrar es justo el caso de uso de un efecto (sistema externo).
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    void load()
  }, [load])

  const reload = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    await load()
  }, [load])

  const updateMember = useCallback(async (id: string, changes: { active?: boolean; role?: Role }) => {
    const { user: updated } = await usersApi.update(id, changes)
    setMembers((current) => current.map((member) => (member.id === updated.id ? updated : member)))
  }, [])

  const updateMeeting = useCallback(async (day: number, changes: MeetingChanges) => {
    const { meeting } = await meetingsApi.update(day, changes)
    setMeetings((current) => current.map((item) => (item.day === day ? meeting : item)))
  }, [])

  const setMyAttendance = useCallback(
    async (status: AttendanceStatus, day: number = today) => {
      const result = await attendanceApi.setMine(day, status)
      if (day === today) {
        setMyAttendanceState(result.status)
        await refreshAttendance()
      }
    },
    [today, refreshAttendance],
  )

  const setFeeAmount = useCallback(async (amount: number) => setFees((await feesApi.setAmount(amount)).fees), [])
  const setFeePayment = useCallback(async (userId: string, paid: boolean) => setFees((await feesApi.setPayment(userId, paid)).fees), [])

  const addBingo = useCallback(async (data: NewBingo) => {
    const { bingo } = await bingosApi.create(data)
    setBingos((current) => [...current, bingo].sort((a, b) => a.date.localeCompare(b.date)))
  }, [])

  const deleteBingo = useCallback(async (id: string) => {
    await bingosApi.remove(id)
    setBingos((current) => current.filter((bingo) => bingo.id !== id))
  }, [])

  const value = useMemo<NovenaData>(() => {
    const activeMembers = members.filter((member) => member.active)
    return {
      loading,
      loadError,
      today,
      members,
      activeMembers,
      meetings,
      fees,
      bingos,
      bingoTotal: bingos.reduce((sum, bingo) => sum + bingo.amount, 0),
      myAttendance,
      attendanceRecords,
      reload,
      updateMember,
      updateMeeting,
      setMyAttendance,
      setFeeAmount,
      setFeePayment,
      addBingo,
      deleteBingo,
    }
  }, [loading, loadError, today, members, meetings, fees, bingos, myAttendance, attendanceRecords, reload, updateMember, updateMeeting, setMyAttendance, setFeeAmount, setFeePayment, addBingo, deleteBingo])

  return <NovenaDataContext.Provider value={value}>{children}</NovenaDataContext.Provider>
}

// eslint-disable-next-line react/only-export-components
export function useNovenaData() {
  const context = useContext(NovenaDataContext)
  if (!context) throw new Error('useNovenaData debe usarse dentro de <NovenaDataProvider>')
  return context
}
