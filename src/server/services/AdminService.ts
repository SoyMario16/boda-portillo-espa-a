import { createHmac } from 'node:crypto'
import { z } from 'zod'
import { creation, change, markDuplicates, readFamilies } from '../../schemas/import'
import type { SupabaseAdminRepository } from '../repositories/SupabaseAdminRepository'
import { createInvitationToken, hashInvitationToken } from '../security/invitation-token'
import { invitationOrigin } from './InvitationService'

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
}
function failure(code: unknown) {
  const key = String(code)
  return { status: key === 'denied' ? 403 : key === 'invalid' ? 422 : 409,
    body: { errors: [messages[key] ?? 'No se pudo verificar el cambio. Actualiza la lista.'] } }
}

export class AdminService {
  private origin: string
  constructor(private repo: SupabaseAdminRepository, site: string,
    private admin: NonNullable<App.Locals['admin']>, private secret: string) {
    this.origin = invitationOrigin(site)
  }

  private sign(value: unknown) {
    return createHmac('sha256', this.secret).update(JSON.stringify(['admin-import', this.admin.eventId, value])).digest('hex')
  }

  private link() {
    const token = createInvitationToken()
    return { digest: hashInvitationToken(token), url: new URL('/i/' + token, this.origin).href }
  }

  async execute(method: string, body: unknown, id?: string) {
    if (method === 'PATCH') {
      const input = change.safeParse(body).data
      if (!input || !id || !z.uuid().safeParse(id).success) return failure('invalid')
      const link = input.action === 'reissue' ? this.link() : undefined
      const result = await this.repo.run(input.action, { ...input, id, digest: link?.digest })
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
      revision, batch, rows: rows.map((row,i) => ({ ...row, digest: links[i].digest })),
    })
    if (result !== 'saved') return failure(result)
    return { status: 201, body: { issued: rows.map((row,i) => ({ ...row, url: links[i].url })) } }
  }
}
