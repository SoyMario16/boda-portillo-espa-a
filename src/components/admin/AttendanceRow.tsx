import { useState } from 'react'
import type { AttendanceGroup, ManualAnswer } from '../../schemas/attendance'
import { channelText, statusText } from '../../domain/attendance'

type Props = { group: AttendanceGroup; open: boolean; send: (input: ManualAnswer) => void }
const date = new Intl.DateTimeFormat('es-GT', { timeZone: 'America/Guatemala', dateStyle: 'medium', timeStyle: 'short' })
const answer = (n: number | null) => n === null ? 'Pendiente' : n === 0 ? 'Declinado' : n + ' asistente' + (n === 1 ? '' : 's')

export default function AttendanceRow({ group: g, open, send }: Props) {
  const [attending, setAttending] = useState('')
  const [count, setCount] = useState(String(g.count || 1))
  const writable = open && g.active
  const { id, version } = g
  function decide(action: 'keep' | 'verified_replace', proposed: number) {
    const choice = action === 'keep' ? answer(g.count) : answer(proposed)
    if (window.confirm('¿Verificaste con ' + g.name + ' que confirma expresamente esta respuesta?\n' + choice)) {
      send({ id, version, count: proposed, action, verified: true })
    }
  }
  return <details>
    <summary>
      <strong>{g.name}</strong> · {statusText[g.status]} · {g.count} de {g.passes}
      {g.reviews.length > 0 && <b> · En revisión</b>}
      {!g.active && ' · Enlace revocado'}
    </summary>
    <p>Grupo {id.slice(0,8)} · {g.source ? channelText[g.source] : 'Sin respuesta'} · Versión {version}</p>
    {g.reviews.map(q => <div className="review" key={q.count}>
      <strong>WhatsApp propone · {answer(q.count)}</strong>
      <p>Verifica la respuesta con el grupo antes de decidir.</p>
      {q.count > g.passes ? <p>La propuesta supera el cupo actual. Consulta a administración.</p>
        : q.version !== version ? <p>La respuesta cambió. Vuelve a registrar la propuesta si sigue vigente.</p>
        : writable && <>
          <button type="button" className="light" onClick={() => decide('keep', q.count)}>Conservar respuesta actual</button>
          <button type="button" onClick={() => decide('verified_replace', q.count)}>Sustituir tras verificar</button>
        </>}
    </div>)}
    {writable && <form onSubmit={e => {
      e.preventDefault()
      if (attending) send({ id, version, action: 'record', count: attending === 'yes' ? Number(count) : 0 })
    }}>
      <label>Respuesta por WhatsApp
        <select required value={attending} onChange={e => setAttending(e.target.value)}>
          <option value="">Selecciona una respuesta</option>
          <option value="yes">Asistirá</option>
          <option value="no">No asistirá</option>
        </select>
      </label>
      {attending === 'yes' && <label>Asistentes
        <input type="number" min="1" max={g.passes} value={count} required onChange={e => setCount(e.target.value)} />
      </label>}
      <button>Registrar respuesta</button>
    </form>}
    {g.history && g.history.length > 0 && <section>
      <h3>Historial · hora de Guatemala</h3>
      <ul>{g.history.map((entry,i) => <li key={i}>
        {date.format(new Date(entry.at))} · {channelText[entry.source]}
        {entry.actor && ' · Cuenta ' + entry.actor} · {answer(entry.before)} → {answer(entry.after)}
      </li>)}</ul>
    </section>}
  </details>
}
