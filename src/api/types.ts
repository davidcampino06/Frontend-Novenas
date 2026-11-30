export type Role = 'admin' | 'participant'
export type AttendanceStatus = 'attending' | 'not_attending' | 'pending'

export const AVATAR_BODIES = ['blob', 'bear', 'cat', 'bunny', 'penguin', 'monster', 'panda', 'fox', 'dog', 'owl', 'snowman', 'robot'] as const
export const AVATAR_ACCESSORIES = ['none', 'santa', 'reindeer', 'elf', 'crown', 'scarf', 'glasses', 'headphones', 'beanie', 'bow', 'halo', 'sunglasses', 'mustache', 'earmuffs'] as const
export type Avatar = {
  body: (typeof AVATAR_BODIES)[number]
  color: string
  eyes: number
  mouth: number
  acc: (typeof AVATAR_ACCESSORIES)[number]
  bg: string
}
export type User = { id: string; name: string; role: Role; active: boolean; phone?: string; avatar: Avatar | null }
export type DaySummary = { day: number; attending: number; notAttending: number }
export type Meeting = { day: number; date: string; time: string; place: string; host: string; notes: string; address: string }
export type MeetingChanges = Pick<Meeting, 'time' | 'place' | 'host' | 'notes' | 'address'>
export type Bingo = { id: string; number: string; date: string; amount: number; notes: string }
export type NewBingo = Omit<Bingo, 'id'>
export type Fees = { amount: number; paidUserIds: string[] }
export type AttendanceRecord = { userId: string; status: AttendanceStatus }

export type AuthResponse = { token: string; user: User }
export type RegisterForm = { name: string; phone: string; password: string; adminCode: string }
export type LoginForm = { phone: string; password: string }
