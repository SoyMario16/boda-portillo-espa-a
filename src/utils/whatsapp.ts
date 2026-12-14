import { validCount } from '../domain/rsvp'

type Decision = { status: 'confirmed' | 'declined'; attendeeCount: number }

export function whatsappNumber(value: string | undefined) {
  const digits = value?.trim().replace(/^\+/, '').replace(/ /g, '')
  return digits && /^[1-9]\d{7,14}$/.test(digits) ? digits : undefined
}

// Only the guest-facing name belongs in the draft, never the invitation URL.
export function whatsappLink(number: string | undefined, displayName: string, passes: number, decision?: Decision) {
  const phone = whatsappNumber(number)
  const group = displayName.replace(/\s+/g, ' ').trim()
  if (!phone || !group || /https?:|\/i\/|[A-Za-z0-9_-]{43}/i.test(group)) return
  if (!Number.isSafeInteger(passes) || passes < 1) return
  let answer = 'Quisiera coordinar mi respuesta para la boda.'
  if (decision) {
    const { status, attendeeCount } = decision
    if (!validCount(status, attendeeCount, passes)) return
    answer = status === 'declined' ? 'No podremos asistir. Total de asistentes: 0.'
      : `Sí asistiremos. Total de asistentes: ${attendeeCount}.`
    if (attendeeCount === 1) answer = 'Sí asistiré. Total de asistentes: 1.'
    if (status === 'declined' && passes === 1) answer = 'No podré asistir. Total de asistentes: 0.'
  }
  const url = new URL(`https://wa.me/${phone}`)
  url.searchParams.set('text', `Hola, Mario y Dorita. Invitación de ${group}. ${answer}`)
  return url.href
}
