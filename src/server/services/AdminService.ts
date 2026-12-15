import { createHmac } from 'node:crypto'
import { z } from 'zod'
import { creation, change, markDuplicates, readFamilies } from '../../schemas/import'
import type { SupabaseAdminRepository } from '../repositories/SupabaseAdminRepository'
import { createInvitationToken, hashInvitationToken } from '../security/invitation-token'
import { invitationOrigin } from './InvitationService'
import { seal, unseal } from '../security/delivery'

const delivery = z.discriminatedUnion('action', [
  z.strictObject({ action: z.literal('delivery') }),
  z.strictObject({ action: z.literal('initialize'), confirmed: z.literal(true), ticket: z.string().length(64) }),
])
const deliveryState = z.object({
  revision: z.int(),
  rows: z.array(z.object({
    id: z.uuid(), name: z.string(), passes: z.int(), digest: z.string(), sealed: z.string().nullable(),
  })),
})

const list = z.object({
  revision: z.int(), repeated: z.boolean(),
  groups: z.array(z.object({
    id: z.uuid(), name: z.string(), passes: z.int(), active: z.boolean(), confirmed: z.int(),
  })),
})

const messages: Record<string, string> = {
  denied: 'No tienes acceso a este grupo.',
  stale: 'La lista cambió. Actualiza y vuelve a revisar antes de continuar.',
  capacity: 'Los pases no pueden ser inferiores a los asistentes confirmados.',
  expired: 'Revisa la vigencia del evento antes de emitir enlaces.',
  collision: 'No se pudo generar un enlace único. Vuelve a intentar.',
  duplicate: 'Confirma que deseas crear grupos separados para las coincidencias.',
  invalid: 'Revisa el nombre, los pases y la acción solicitada.',
  empty: 'No hay grupos activos para entregar.',
  locked: 'No se pudo abrir la entrega. Comprueba la clave de cifrado del servidor. No se cambiaron enlaces.',
}
function failure(code: unknown) {
  const key = String(code)
  return { status: key === 'denied' ? 403 : key === 'invalid' ? 422 : 409,
    body: { errors: [messages[key] ?? 'No se pudo verificar el cambio. Actualiza la lista.'] } }
}

export class AdminService {
  private origin: string
  constructor(private repo: SupabaseAdminRepository, site: string,
    private admin: NonNullable<App.Locals['admin']>, private secret: string, private deliveryKey?: string) {
    this.origin = invitationOrigin(site)
  }

  private sign(value: unknown) {
    return createHmac('sha256', this.secret).update(JSON.stringify(['admin-import', this.admin.eventId, value])).digest('hex')
  }

  private link() {
    const token = createInvitationToken()
    return { digest: hashInvitationToken(token), sealed: seal(this.deliveryKey, this.admin.eventId, token),
      url: new URL('/i/' + token, this.origin).href }
  }

  private async general(input: z.infer<typeof delivery>) {
    const state = await this.repo.run('delivery', {})
    if (typeof state === 'string') return failure(state)
    const { revision, rows } = deliveryState.parse(state)
    if (!rows.length) return failure('empty')
    const missing = rows.filter(row => row.sealed === null)
    const ticket = this.sign(['delivery', this.admin.userId, revision, rows])
    if (input.action === 'initialize' && (!missing.length || ticket !== input.ticket)) return failure('stale')
    const replacements: { id: string; previous: string; digest: string; sealed: string }[] = []
    const issued: { name: string; passes: number; url: string }[] = []
    try {
      for (const row of rows) {
        const { id, name, passes } = row
        if (row.sealed !== null) {
          const token = unseal(this.deliveryKey, this.admin.eventId, row.digest, row.sealed)
          issued.push({ name, passes, url: new URL('/i/' + token, this.origin).href })
        } else if (input.action === 'initialize') {
          const { url, digest, sealed } = this.link()
          replacements.push({ id, previous: row.digest, digest, sealed })
          issued.push({ name, passes, url })
        }
      }
    } catch { return failure('locked') }
    if (input.action === 'delivery' && missing.length) {
      return { status: 200, body: { ticket, missing: missing.map(row => row.name), total: rows.length } }
    }
    if (replacements.length) {
      const result = await this.repo.run('initialize', { revision, confirmed: true, rows: replacements })
      if (result !== 'saved') return failure(result)
    }
    return { status: 200, body: { issued } }
  }

  async execute(method: string, body: unknown, id?: string) {
    if (method === 'POST') {
      const input = delivery.safeParse(body).data
      if (input) return this.general(input)
    }
    if (method === 'PATCH') {
      const input = change.safeParse(body).data
      if (!input || !id || !z.uuid().safeParse(id).success) return failure('invalid')
      const link = input.action === 'reissue' ? this.link() : undefined
      const result = await this.repo.run(input.action, { ...input, id, digest: link?.digest, sealed: link?.sealed })
      if (result !== 'saved') return failure(result)
      return { status: 200, body: { url: link?.url } }
    }
    if (method === 'GET') {
      const result = await this.repo.run('list', {})
      if (result === 'denied') return failure(result)
      const { groups, revision } = list.parse(result)
      return { status: 200, body: { groups, revision } }
    }
    const input = creation.safeParse(body).data
    if (!input) return failure('invalid')
    const { rows, errors } = readFamilies(input.source)
    if (errors.length) return { status: 422, body: { errors } }
    const batch = this.sign(rows.map(row => JSON.stringify(row)).sort())
    const state = await this.repo.run('list', { batch })
    if (state === 'denied') return failure(state)
    const { groups, revision, repeated } = list.parse(state)
    const preview = markDuplicates(rows, groups)
    const ticket = this.sign([this.admin.userId, revision, repeated, preview])
    if (input.action === 'preview') return { status: 200, body: { preview, repeated, ticket } }
    if (input.ticket !== ticket) return failure('stale')
    if ((repeated || preview.some(row => row.duplicate)) && !input.separate) return failure('duplicate')
    const links = rows.map(() => this.link())
    const result = await this.repo.run('issue', {
      revision, batch, rows: rows.map((row,i) => ({ ...row, digest: links[i].digest, sealed: links[i].sealed })),
    })
    if (result !== 'saved') return failure(result)
    return { status: 201, body: { issued: rows.map((row,i) => ({ ...row, url: links[i].url })) } }
  }
}
