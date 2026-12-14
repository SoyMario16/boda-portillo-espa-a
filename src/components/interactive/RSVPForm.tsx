import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { rsvpForm, rsvpResult, type RsvpSnapshot } from '../../schemas/rsvp'
import { closedMessage, contactMessage, rsvpMessage } from './rsvpMessage'

interface Props {
  initial: RsvpSnapshot
  passes: number
}

type Decision = { status: 'confirmed' | 'declined'; attendeeCount: number }
type State = 'editing' | 'saved' | 'error' | 'conflict' | 'closed' | 'invalid' | 'limited'

const messages = {
  editing: '',
  saved: 'Gracias por responder. Tu respuesta se guardó.',
  error: 'No pudimos verificar el envío. Revisa tu conexión y vuelve a intentarlo.',
  conflict: 'La respuesta o los pases cambiaron. Recarga para revisar los datos actuales.',
  closed: closedMessage,
  invalid: 'Este enlace ya no está disponible.',
  limited: 'Demasiados intentos. Espera un minuto antes de volver a enviar.',
}

export default function RSVPForm({ initial, passes }: Props) {
  const [reply, setReply] = useState(initial)
  const [state, setState] = useState<State>(initial.status === 'pending' ? 'editing' : 'saved')
  const [justSaved, setJustSaved] = useState(false)
  const notice = useRef<HTMLParagraphElement>(null)
  const busy = useRef(false)
  const { register, handleSubmit, watch, setValue, setFocus, formState: { errors, isSubmitting } } = useForm<Decision>({
    resolver: zodResolver(rsvpForm(passes)),
    defaultValues: {
      status: initial.status === 'pending' ? undefined : initial.status,
      attendeeCount: initial.attendeeCount ?? 1,
    },
  })
  const choice = watch('status')
  const editing = state === 'editing' || state === 'error' || state === 'limited'
  const status = register('status', {
    onChange(event) {
      setValue('attendeeCount', event.target.value === 'declined' ? 0 : reply.attendeeCount || 1, { shouldValidate: true })
    },
  })
  const count = register('attendeeCount', { valueAsNumber: true })
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (state === 'editing') setFocus('status')
    else notice.current?.focus()
  }, [state, setFocus])

  async function send(decision: Decision) {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15000)
    try {
      // Read the credential only at submission. Never serialize it in SSR props.
      const token = location.pathname.match(/^\/i\/([\w-]{43})\/?$/)?.[1]
      if (!token) return setState('invalid')
      const response = await fetch('/api/rsvp', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...decision, expectedVersion: reply.version, token }),
        redirect: 'error', signal: controller.signal,
      })
      if (response.status === 409 || response.status === 422) return setState('conflict')
      if (response.status === 410) return setState('closed')
      if (response.status === 404) return setState('invalid')
      if (response.status === 429) return setState('limited')
      if (response.status !== 200) return setState('error')
      const saved = rsvpResult.parse(await response.json())
      if (typeof saved === 'string' || saved.status !== decision.status || saved.attendeeCount !== decision.attendeeCount
        || saved.version < reply.version || saved.version > reply.version + 1) {
        return setState('error')
      }
      setReply({ ...reply, ...saved })
      setJustSaved(true)
      setState('saved')
    } catch {
      setState('error')
    } finally {
      window.clearTimeout(timeout)
    }
  }

  return <>
    {state !== 'conflict' && state !== 'invalid' && <p className="reply-summary">{rsvpMessage(reply)}</p>}
    <p tabIndex={-1} ref={notice} role="status" aria-atomic="true" className="reply-notice">
      {isSubmitting ? 'Enviando respuesta…' : state === 'saved' && !justSaved ? '' : messages[state]}
    </p>
    {editing && <form noValidate aria-busy={isSubmitting} onSubmit={event => {
      event.preventDefault()
      if (busy.current) return
      busy.current = true
      void handleSubmit(send)(event).finally(() => { busy.current = false })
    }}>
      <fieldset disabled={isSubmitting}>
        <legend>¿Podrás acompañarnos?</legend>
        <div className="options">
          <label><input type="radio" {...status} value="confirmed" required /> Sí, asistiré</label>
          <label><input type="radio" {...status} value="declined" required /> No asistiré</label>
        </div>
        {errors.status && <p role="alert">Elige una respuesta para continuar.</p>}
        {choice === 'confirmed' && <>
          <label className="quantity">Asistentes
            {passes <= 50
              ? <select {...count} aria-describedby="count-help" aria-invalid={!!errors.attendeeCount}>
                  {Array.from({ length: passes }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
                </select>
              : <input {...count} type="number" min={1} max={passes} step={1} inputMode="numeric"
                  aria-describedby="count-help" aria-invalid={!!errors.attendeeCount} />}
          </label>
          <p id="count-help">Inclúyete en el total. Cada niño ocupa un pase.</p>
          {errors.attendeeCount && <p role="alert">{errors.attendeeCount.message}</p>}
        </>}
        {choice === 'declined' && <p>Se registrarán 0 asistentes.</p>}
        <button type="submit" className="invitation-action">
          {isSubmitting ? 'Enviando…' : state === 'error' ? 'Reintentar' : 'Guardar respuesta'}
        </button>
      </fieldset>
    </form>}
    {state === 'saved' && <button type="button" className="invitation-action" onClick={() => setState('editing')}>
      Editar respuesta
    </button>}
    {state === 'conflict' && <button type="button" className="invitation-action" onClick={() => location.reload()}>
      Recargar invitación
    </button>}
    {['invalid', 'error', 'limited'].includes(state) && <p>{contactMessage}</p>}
  </>
}
