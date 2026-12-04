import { api, json } from './client'
import type { AttendanceRecord, AttendanceStatus, AuthResponse, Avatar, Bingo, DaySummary, Fees, LoginForm, Meeting, MeetingChanges, NewBingo, RegisterForm, Role, User } from './types'

export const authApi = {
  register: (form: RegisterForm) => api<AuthResponse>('/auth/register', { method: 'POST', body: json(form) }),
  login: (form: LoginForm) => api<AuthResponse>('/auth/login', { method: 'POST', body: json(form) }),
  me: () => api<{ user: User }>('/auth/me'),
  changePassword: (currentPassword: string, newPassword: string) => api<void>('/auth/password', { method: 'PUT', body: json({ currentPassword, newPassword }) }),
}

export const usersApi = {
  list: () => api<{ users: User[] }>('/users'),
  update: (id: string, changes: { active?: boolean; role?: Role }) => api<{ user: User }>(`/users/${id}`, { method: 'PATCH', body: json(changes) }),
  remove: (id: string) => api<void>(`/users/${id}`, { method: 'DELETE' }),
  resetPassword: (id: string) => api<{ password: string; user: User }>(`/users/${id}/reset-password`, { method: 'POST' }),
  setMyAvatar: (avatar: Avatar | null) => api<{ user: User }>('/users/me/avatar', { method: 'PUT', body: json({ avatar }) }),
}

export const meetingsApi = {
  list: () => api<{ meetings: Meeting[] }>('/meetings'),
  update: (day: number, changes: MeetingChanges) => api<{ meeting: Meeting }>(`/meetings/${day}`, { method: 'PATCH', body: json(changes) }),
}

export const attendanceApi = {
  mine: (day: number) => api<{ status: AttendanceStatus }>(`/attendance/${day}/me`),
  setMine: (day: number, status: AttendanceStatus) => api<{ status: AttendanceStatus }>(`/attendance/${day}/me`, { method: 'PATCH', body: json({ status }) }),
  forDay: (day: number) => api<{ attendance: AttendanceRecord[] }>(`/attendance/${day}`),
  summary: () => api<{ summary: DaySummary[] }>('/attendance/summary'),
  medals: () => api<{ nights: { userId: string; nights: number }[] }>('/attendance/medals'),
}

export const feesApi = {
  get: () => api<{ fees: Fees }>('/fees'),
  setAmount: (amount: number) => api<{ fees: Fees }>('/fees', { method: 'PATCH', body: json({ amount }) }),
  setPayment: (userId: string, paid: boolean) => api<{ fees: Fees }>(`/fees/payments/${userId}`, { method: 'PUT', body: json({ paid }) }),
}

export const bingosApi = {
  list: () => api<{ bingos: Bingo[]; total: number; goal: number }>('/bingos'),
  setGoal: (goal: number) => api<{ goal: number }>('/bingos/goal', { method: 'PUT', body: json({ goal }) }),
  create: (data: NewBingo) => api<{ bingo: Bingo; total: number }>('/bingos', { method: 'POST', body: json(data) }),
  remove: (id: string) => api<{ total: number }>(`/bingos/${id}`, { method: 'DELETE' }),
}

export const pushApi = {
  publicKey: () => api<{ key: string | null }>('/push/public-key'),
  subscribe: (subscription: PushSubscriptionJSON) => api<{ ok: boolean }>('/push/subscribe', { method: 'POST', body: json(subscription) }),
  unsubscribe: (endpoint: string) => api<{ ok: boolean }>('/push/unsubscribe', { method: 'POST', body: json({ endpoint }) }),
  test: () => api<{ sent: number }>('/push/test', { method: 'POST' }),
  broadcast: (title: string, body: string) => api<{ sent: number }>('/push/broadcast', { method: 'POST', body: json({ title, body }) }),
}

export const backupApi = {
  download: () => api<{ exportedAt: string; tables: { users: unknown[] } & Record<string, unknown[]> }>('/backup'),
}
