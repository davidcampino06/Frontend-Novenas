import { api } from '../api/client'
import type { LastChange } from './updates'

export const syncApi = {
  get: () => api<{ version: string; lastChange: LastChange }>('/sync'),
}
