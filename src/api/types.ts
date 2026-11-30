export type Role = 'admin' | 'participant'
export type AttendanceStatus = 'attending' | 'not_attending' | 'pending'

export const AVATAR_STYLES = ['adventurer', 'avataaars', 'lorelei', 'fun-emoji', 'notionists', 'big-smile'] as const
export type AvatarStyle = (typeof AVATAR_STYLES)[number]
export type Avatar = { style: AvatarStyle; seed: string; bg: string; hat: boolean }
export type User = { id: string; name: string; role: Role; active: boolean; phone?: string; avatar: Avatar | null }
export type DaySummary = { day: number; attending: number; notAttending: number }
export type Meeting = { day: number; date: string; time: string; place: string; host: string; notes: string }
export type MeetingChanges = Pick<Meeting, 'time' | 'place' | 'host' | 'notes'>
export type Bingo = { id: string; number: string; date: string; amount: number; notes: string }
export type NewBingo = Omit<Bingo, 'id'>
export type Fees = { amount: number; paidUserIds: string[] }
export type AttendanceRecord = { userId: string; status: AttendanceStatus }

export type AuthResponse = { token: string; user: User }
export type RegisterForm = { name: string; phone: string; password: string; adminCode: string }
export type LoginForm = { phone: string; password: string }
