import type { APIRoute } from 'astro'
import { attendance } from '../../../server/auth/attendance'

export const prerender = false

export const GET: APIRoute = async ({ locals }) => {
  const csv = locals.admin && await attendance(locals.admin).report(true)
  if (typeof csv !== 'string') return new Response(null, { status: 403 })
  return new Response(csv, { headers: {
    'Content-Type': 'text/csv; charset=utf-8',
    'Content-Disposition': 'attachment; filename="asistencia.csv"',
    'X-Content-Type-Options': 'nosniff',
  } })
}
