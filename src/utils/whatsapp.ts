import type { Meeting } from '../api/types'
import { formatShortDate, formatTime } from './dates'

/** Abre WhatsApp (app o web) con un mensaje listo para enviar a quien el usuario elija, por ejemplo el grupo de la familia. */
export function openWhatsApp(text: string) {
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
}

export function meetingReminder(meeting: Meeting, attending: number) {
  const lines = [
    `🎄 *Novena de aguinaldos · Día ${meeting.day}*`,
    `📅 ${formatShortDate(meeting.date)} a las ${formatTime(meeting.time)}`,
    `📍 ${meeting.place}`,
    `🏠 Recibe: ${meeting.host}`,
  ]
  if (meeting.notes) lines.push(`📝 ${meeting.notes}`)
  lines.push(`👥 Ya confirmaron ${attending} ${attending === 1 ? 'persona' : 'personas'}.`, '', `Confirma tu asistencia aquí 👉 ${window.location.origin}/calendario`)
  return lines.join('\n')
}

export function registrationInvite() {
  return `🎄 ¡Únete a la *Novena Familiar*! Ahí están los días, las oraciones, la cuota y el bingo.\nRegístrate aquí 👉 ${window.location.origin}/registro`
}
