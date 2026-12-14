import type { RsvpSnapshot } from '../../schemas/rsvp'

export function rsvpMessage(reply: RsvpSnapshot): string {
  if (reply.status === 'pending') return 'Respuesta pendiente'
  if (reply.status === 'declined') return 'Respuesta guardada · No asistiré'
  return reply.attendeeCount === 1 ? '1 asistente confirmado' : `${reply.attendeeCount} asistentes confirmados`
}

export const closedMessage = 'El plazo para confirmar asistencia ha terminado.'
export const contactMessage = 'Para recibir ayuda, escribe por WhatsApp a quien te envió la invitación.'
export const whatsappNotice = 'Se abrirá un borrador con el nombre del grupo. Debes enviarlo y esperar la confirmación del equipo. Abrir el chat no registra tu respuesta.'
