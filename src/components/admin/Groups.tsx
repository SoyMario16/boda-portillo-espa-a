import { useEffect, useState, type SubmitEvent } from 'react'
import type { Family } from '../../schemas/import'
import { download, type Issued } from './delivery'
import './groups.css'

type Group = Family & { id: string; active: boolean; confirmed: number }
type List = { groups: Group[]; revision: number }
type Legacy = { ticket: string; missing: string[]; total: number }
type Source = { name: string; passes: string } | { csv: string }
type Preview = { preview: (Family & { duplicate: boolean })[]; repeated: boolean; ticket: string; source: Source }

async function request<T>(body?: object, id?: string): Promise<T> {
  const response = await fetch('/api/admin/invitations' + (id ? '/' + id : ''), {
    method: id ? 'PATCH' : body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), cache: 'no-store',
  })
  if (response.status === 401) throw Error('Vuelve a iniciar sesión.')
  if (response.status === 403) throw Error('Necesitas acceso de administrador.')
  if (response.status === 429) throw Error('Espera un minuto y actualiza la lista.')
  if (!response.ok) {
    const problem = await response.json().catch(() => null)
    throw Error(problem?.errors?.join('\n') || 'Actualiza la lista para comprobar si se guardó el cambio.')
  }
  return response.json()
}

function fields(group?: Group) {
  return <>
    <label>Nombre del grupo<input name="name" required maxLength={160} defaultValue={group?.name} /></label>
    <label>Pases<input name="passes" type="number" min="1" max="2147483647" required defaultValue={group?.passes ?? 1} /></label>
  </>
}

export default function Groups() {
  const [list, setList] = useState<List>()
  const [review, setReview] = useState<Preview>()
  const [issued, setIssued] = useState<Issued[]>([])
  const [legacy, setLegacy] = useState<Legacy>()
  const [csv, setCsv] = useState(false)
  const [busy, setBusy] = useState(false)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [note, setNote] = useState('')
  const [separate, setSeparate] = useState(false)
  const duplicate = review?.repeated || review?.preview.some(row => row.duplicate)

  async function run(work: () => Promise<void>) {
    setBusy(true)
    setError('')
    setNote('')
    try { await work() }
    catch (e) {
      setError(e instanceof TypeError ? 'No pudimos comprobar el resultado. Actualiza la lista antes de reintentar.'
        : e instanceof Error ? e.message : 'No se pudo completar la operación.')
    } finally { setBusy(false) }
  }

  async function refresh() {
    setReview(undefined)
    setLegacy(undefined)
    setList(await request<List>())
  }
  useEffect(() => {
    void run(refresh)
    const clear = () => setIssued([])
    window.addEventListener('pagehide', clear)
    return () => window.removeEventListener('pagehide', clear)
  }, [])

  useEffect(() => {
    if (error || note || issued.length) document.getElementById('group-notice')?.focus()
  }, [error, note, issued])

  function preview(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    void run(async () => {
      setReview(undefined)
      setSeparate(false)
      const file = data.get('file')
      let source: Source
      if (file instanceof File) {
        if (file.size > 262144) throw Error('El archivo supera 256 KiB.')
        try { source = { csv: new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer()) } }
        catch { throw Error('Guarda el CSV en UTF-8 antes de cargarlo.') }
      } else source = { name: String(data.get('name')), passes: String(data.get('passes')) }
      const result = await request<Preview>({ action: 'preview', source })
      setReview({ ...result, source })
    })
  }

  function issue() {
    if (!review) return
    void run(async () => {
      const { issued } = await request<{ issued: Issued[] }>({
        action: 'issue', ticket: review.ticket, source: review.source, separate,
      })
      setIssued(issued)
      await refresh()
    })
  }

  function general(confirmation?: Legacy) {
    void run(async () => {
      setLegacy(undefined)
      const result = await request<Legacy | { issued: Issued[] }>(confirmation
        ? { action: 'initialize', ticket: confirmation.ticket, confirmed: true }
        : { action: 'delivery' })
      if ('missing' in result) {
        setLegacy(result)
        return
      }
      download(result.issued, true)
      setNote('Descarga preparada para ' + result.issued.length + ' grupos activos.')
      if (confirmation) await refresh()
    })
  }

  function change(group: Group, action: 'edit' | 'revoke' | 'reissue', data?: FormData) {
    if (!list) return
    if (!data && !window.confirm((action === 'revoke' ? '¿Revocar el enlace de ' : '¿Emitir un nuevo enlace para ')
      + group.name + '? El anterior dejará de funcionar. Se conservará la respuesta.')) return
    void run(async () => {
      const result = await request<{ url?: string }>({
        action, revision: list.revision, ...(data ? Object.fromEntries(data) : { confirmed: true }),
      }, group.id)
      if (result.url) {
        setIssued([{ ...group, url: result.url }])
      } else setNote(action === 'edit' ? 'Datos actualizados.' : 'Enlace revocado.')
      await refresh()
    })
  }

  return <div className="manager">
    <div id="group-notice" tabIndex={-1}>
      {error && <p role="alert">{error}</p>}
      <p role="status">{busy ? 'Procesando…' : note}</p>
    </div>
    {issued.length > 0 && <section>
      <h2>Entrega privada · {issued.length}</h2>
      <p>Esta entrega incluye los enlaces recién emitidos. Para descargar todos los grupos activos, cierra esta entrega y usa el CSV general.</p>
      <button onClick={() => download(issued)}>Descargar CSV con enlaces</button>
      <button className="light" onClick={() => setIssued([])}>Cerrar entrega</button>
    </section>}
    <fieldset disabled={busy || !!issued.length} hidden={!!issued.length}>
      <section>
        <h2>Invitaciones para los clientes</h2>
        <p>Un archivo con nombre, pases y enlace privado de cada grupo activo, incluidos los que no aparecen en la búsqueda. Comparte el archivo solo con los clientes.</p>
        {legacy ? <div className="review" role="region" aria-label="Confirmar reemisión inicial">
          <h3>{legacy.missing.length} de {legacy.total} grupos necesitan enlaces nuevos</h3>
          <p>Los enlaces anteriores de estos grupos dejarán de funcionar. Se conservarán sus pases y respuestas. Las próximas descargas mantendrán los enlaces.</p>
          <ol>{legacy.missing.map((name, i) => <li key={i}>{name}</li>)}</ol>
          <button className="light" onClick={() => setLegacy(undefined)}>Cancelar</button>
          <button onClick={() => general(legacy)}>Confirmar reemisión y descargar</button>
        </div> : <button disabled={!list?.groups.some(group => group.active)} onClick={() => general()}>
          Descargar CSV general
        </button>}
      </section>
      <section>
        <h2>Agregar grupos</h2>
        <div className="tools">
          <button aria-pressed={!csv} onClick={() => { setCsv(false); setReview(undefined) }}>Un grupo</button>
          <button aria-pressed={csv} onClick={() => { setCsv(true); setReview(undefined) }}>Importar CSV</button>
        </div>
        <form key={String(csv)} onChange={() => setReview(undefined)} onSubmit={preview}>
          {csv ? <label>CSV UTF-8 · display_name,reserved_passes · Hasta 500 grupos y 256 KiB
            <input type="file" name="file" accept=".csv,text/csv" required />
          </label> : fields()}
          <button>Previsualizar</button>
        </form>
        <p>Cada niño ocupa un pase. Incluye a todos en el total.</p>
        {review && <div className="review">
          <h3>Vista previa · {review.preview.length} {review.preview.length === 1 ? 'grupo' : 'grupos'} · Total de pases · {review.preview.reduce((n,r) => n+r.passes,0)}</h3>
          <ol>{review.preview.map((row,i) => <li key={i}>{row.name} · {row.passes}
            {row.duplicate && <strong> · Posible duplicado</strong>}</li>)}</ol>
          {review.repeated && <strong>Este lote ya se importó.</strong>}
          {duplicate && <label><input type="checkbox" checked={separate} onChange={e => setSeparate(e.target.checked)} />
            Crear grupos separados aunque haya coincidencias</label>}
          <button disabled={!!duplicate && !separate} onClick={issue}>Confirmar y emitir enlaces</button>
        </div>}
      </section>
      <section>
        <h2>Grupos registrados{list && ' · ' + list.groups.length}</h2>
        <div className="tools">
          <input type="search" aria-label="Buscar grupo" placeholder="Buscar grupo" value={search} onChange={e => setSearch(e.target.value)} />
          <button className="light" onClick={() => void run(refresh)}>Actualizar lista</button>
        </div>
        {list?.groups.filter(g => g.name.toLowerCase().includes(search.trim().toLowerCase())).map(g =>
          <details key={g.id + list.revision}>
            <summary>{g.name} · {g.passes} {g.passes === 1 ? 'pase' : 'pases'} · {g.active ? 'Activo' : 'Revocado'} · {g.id.slice(0,8)}</summary>
            <p>Asistentes confirmados en este grupo · {g.confirmed}</p>
            <form onSubmit={e => { e.preventDefault(); change(g, 'edit', new FormData(e.currentTarget)) }}>
              {fields(g)}<button>Guardar cambios</button>
            </form>
            <button className="light" onClick={() => change(g,'reissue')}>Reemitir enlace</button>
            {g.active && <button className="light" onClick={() => change(g,'revoke')}>Revocar enlace</button>}
          </details>)}
      </section>
    </fieldset>
  </div>
}
