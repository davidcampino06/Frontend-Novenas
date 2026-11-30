import { BookOpen, CalendarDays, Gift, Home, Music2, Ticket, Users, Wallet, type LucideIcon } from 'lucide-react'

export type SectionKey = 'inicio' | 'calendario' | 'novena' | 'cuota' | 'bingo' | 'villancicos' | 'familia'

export type Section = {
  key: SectionKey
  path: string
  label: string
  tagline: string
  icon: LucideIcon
  /** Color del emblema de la sección (variable CSS). */
  tone: 'pine' | 'berry' | 'gold' | 'ice' | 'cocoa' | 'mint' | 'snow'
}

export const sections: Section[] = [
  { key: 'inicio', path: '/', label: 'Inicio', tagline: 'Todo de un vistazo', icon: Home, tone: 'snow' },
  { key: 'calendario', path: '/calendario', label: 'Días de novena', tagline: 'Los 9 encuentros y quién asiste', icon: CalendarDays, tone: 'berry' },
  { key: 'novena', path: '/novena', label: 'Novena', tagline: 'Oraciones de cada día', icon: BookOpen, tone: 'gold' },
  { key: 'cuota', path: '/cuota', label: 'Cuota familiar', tagline: 'La cena de Nochebuena', icon: Wallet, tone: 'pine' },
  { key: 'bingo', path: '/bingo', label: 'Bingo', tagline: 'El ahorro de la familia', icon: Ticket, tone: 'ice' },
  { key: 'villancicos', path: '/villancicos', label: 'Villancicos', tagline: 'Para cantar juntos', icon: Music2, tone: 'mint' },
  { key: 'familia', path: '/familia', label: 'Familia', tagline: 'Integrantes y permisos', icon: Users, tone: 'cocoa' },
]

export const sectionByKey = (key: SectionKey) => sections.find((section) => section.key === key)!

export const BrandIcon = Gift
