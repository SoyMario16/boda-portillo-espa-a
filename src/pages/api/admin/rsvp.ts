import type { APIRoute } from 'astro'
import { attendance } from '../../../server/auth/attendance'
import { readAdminJson } from '../../../server/auth/read-json'

export const prerender = false

export const GET: APIRoute = async ({ locals }) => {
  const report = locals.admin && await attendance(locals.admin).report(false)
  return report ? Response.json(report) : new Response(null, { status: 403 })
}

export const POST: APIRoute = async ({ request, locals }) => {
  if (!locals.admin) return new Response(null, { status: 403 })
  const { status, code } = await attendance(locals.admin).record(await readAdminJson(request, 2048))
  return Response.json({ code }, { status })
}
