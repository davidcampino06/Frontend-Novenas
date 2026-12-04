import type { Meeting } from '../api/types'
import { formatShortDate, formatTime } from './dates'

/** Número en formato internacional para Colombia (+57) si viene de 10 dígitos. */
export function internationalPhone(phone: string) {
  const digits = phone.replace(/\D/g, '')
  return digits.length === 10 ? `57${digits}` : digits
}

/** Abre WhatsApp con un mensaje listo. Sin número, la persona elige el chat (por ejemplo el grupo de la familia). */
export function openWhatsApp(text: string, phone?: string) {
  const target = phone ? internationalPhone(phone) : ''
  window.open(`https://wa.me/${target}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
}

/** Abre la app de mensajes (SMS) con el texto listo. Funciona en Android y iPhone. */
export function openSms(phone: string, text: string) {
  window.location.href = `sms:+${internationalPhone(phone)}?&body=${encodeURIComponent(text)}`
}

export function mapsUrl(meeting: Pick<Meeting, 'address' | 'place'>) {
  const query = meeting.address ? `${meeting.address}` : meeting.place
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function meetingReminder(meeting: Meeting, attending: number) {
  const lines = [
    `🎄 *Novena de aguinaldos · Día ${meeting.day}*`,
    `📅 ${formatShortDate(meeting.date)} a las ${formatTime(meeting.time)}`,
    `📍 ${meeting.place}${meeting.address ? ` (${meeting.address})` : ''}`,
    `🏠 Recibe: ${meeting.host}`,
  ]
  if (meeting.address) lines.push(`🗺️ Cómo llegar: ${mapsUrl(meeting)}`)
  if (meeting.notes) lines.push(`📝 ${meeting.notes}`)
  lines.push(`👥 Ya confirmaron ${attending} ${attending === 1 ? 'persona' : 'personas'}.`, '', `Confirma tu asistencia aquí 👉 ${window.location.origin}/calendario`)
  return lines.join('\n')
}

/** Mensaje corto y personal para un familiar (sirve para WhatsApp o SMS). */
export function personalReminder(name: string, meeting: Meeting) {
  const first = name.split(' ')[0]
  return `Hola ${first} 👋 Te recordamos la novena, día ${meeting.day}: ${formatShortDate(meeting.date)} a las ${formatTime(meeting.time)} en ${meeting.place}${meeting.address ? ` (${meeting.address})` : ''}. ¿Nos acompañas? Confirma aquí: ${window.location.origin}/calendario 🎄`
}

export function registrationInvite() {
  return `🎄 ¡Únete a la *Novena Familiar*! Ahí están los días, las oraciones, la cuota y el bingo.\nRegístrate aquí 👉 ${window.location.origin}/registro`
}

export function passwordMessage(name: string, password: string) {
  const first = name.split(' ')[0]
  return `Hola ${first} 👋 Te puse una contraseña nueva para entrar a la *Novena Familiar*: *${password}*\nEntra con tu número y esa contraseña aquí 👉 ${window.location.origin}/login\nLuego cámbiala por una tuya en *Perfil → Cambiar contraseña* 🎄`
}
