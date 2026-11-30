/** Medallas según las noches de novena a las que la persona confirmó asistencia (ya pasadas). */
export const MEDALS = [
  { min: 1, emoji: '🕯️', name: 'Primera velita', description: 'Asististe a tu primera noche' },
  { min: 3, emoji: '⭐', name: 'Estrella de Belén', description: '3 noches de novena' },
  { min: 5, emoji: '🎁', name: 'Fiel a la novena', description: '5 noches de novena' },
  { min: 7, emoji: '🔔', name: 'Campana de oro', description: '7 noches de novena' },
  { min: 9, emoji: '👑', name: 'Novena completa', description: '¡Las 9 noches!' },
] as const

export function medalFor(nights: number) {
  return [...MEDALS].reverse().find((medal) => nights >= medal.min) ?? null
}
