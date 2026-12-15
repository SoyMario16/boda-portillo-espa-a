import { useEffect, useState } from 'react'
import type { ManualAnswer, Snapshot } from '../../schemas/attendance'
import { statusText, type totals } from '../../domain/attendance'
import AttendanceRow from './AttendanceRow'
import './groups.css'
import './attendance.css'

type Report = Snapshot & { totals: ReturnType<typeof totals> }
const messages: Record<string,string> = {
  saved: 'La respuesta ya consta en el registro.',
  review_required: 'Hay una discrepancia. Verifica con el grupo antes de cambiar la respuesta vigente.',
  kept: 'Se conservó la respuesta vigente.',
  conflict: 'La versión cambió. Revisa los datos actualizados antes de continuar.',
  closed: 'El plazo terminó. No se registró el cambio.',
  capacity: 'La cantidad está fuera del cupo del grupo.',
  invalid: 'Revisa la respuesta y la vigencia del enlace.',
}

export default function Attendance() {
  const [report, setReport] = useState<Report>()
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  async function update(input?: ManualAnswer) {
    setBusy(true)
    setMessage('')
    let notice = ''
    try {
      if (input) {
        const response = await fetch('/api/admin/rsvp', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
        })
        if ([401,403,429].includes(response.status)) throw response
        const { code } = await response.json()
        notice = messages[code] ?? 'Revisa la respuesta vigente.'
      }
      const response = await fetch('/api/admin/rsvp', { cache: 'no-store' })
      if (!response.ok) throw response
      setReport(await response.json())
      setMessage(notice)
    } catch (error) {
      setReport(undefined)
      const status = error instanceof Response ? error.status : 0
      setMessage(status === 401 || status === 403 ? 'Acceso no disponible. Vuelve a iniciar sesión.'
        : status === 429 ? 'Espera un minuto y actualiza los datos.'
        : 'No se pudo verificar el resultado. Actualiza antes de repetir la operación.')
    } finally {
      setBusy(false)
      if (input) document.getElementById('attendance-message')?.focus()
    }
  }

  useEffect(() => { void update() }, [])
  const t = report?.totals
  const visible = report?.groups.filter(g =>
    (filter === 'all' || g.status === filter || (filter === 'review' && g.reviews.length > 0))
    && (g.name + ' ' + g.id.slice(0,8)).toLowerCase().includes(search.trim().toLowerCase()))
  return <div className="manager attendance">
    <p id="attendance-message" tabIndex={-1} role="status">{busy ? 'Actualizando…' : message}</p>
    <fieldset disabled={busy}>
      <div className="tools">
        <button className="light" onClick={() => void update()}>Actualizar datos</button>
        {report && <a href="/api/admin/export" download>Descargar CSV del evento</a>}
      </div>
      {report && t && <>
        <section>
          <h2>Asistencia del evento</h2>
          <dl>
            <div><dt>Grupos</dt><dd>{report.groups.length}</dd></div>
            <div><dt>Pases asignados</dt><dd>{t.passes}</dd></div>
            <div><dt>Personas confirmadas</dt><dd>{t.people}</dd></div>
          </dl>
          <p>Grupos pendientes · {t.pending}　 Confirmados · {t.confirmed}　 Declinados · {t.declined}</p>
          <p>En revisión · {t.reviews} grupos. Solo se suma la respuesta vigente.</p>
        </section>
        <section>
          <h2>Respuestas por grupo</h2>
          <p>{report.open ? 'Incluye a los niños en el total. Cada persona ocupa un pase.' : 'El registro de asistencia está cerrado.'}</p>
          <div className="tools">
            <input type="search" value={search} onChange={e => setSearch(e.target.value)} aria-label="Buscar grupo" placeholder="Nombre o código" />
            <select value={filter} aria-label="Filtrar grupos" onChange={e => setFilter(e.target.value)}>
              <option value="all">Todos los grupos</option>
              {Object.entries(statusText).map(([key,label]) => <option value={key} key={key}>{label}</option>)}
              <option value="review">En revisión</option>
            </select>
          </div>
          <p>{visible?.length} de {report.groups.length} grupos · Los filtros solo afectan a la lista.</p>
          {visible?.map(g => <AttendanceRow key={g.id + ':' + g.version + ':' + g.passes}
            group={g} open={report.open} send={input => void update(input)} />)}
        </section>
      </>}
    </fieldset>
  </div>
}
