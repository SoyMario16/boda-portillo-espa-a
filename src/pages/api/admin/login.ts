import type { APIRoute } from 'astro'

export const prerender = false

export const POST: APIRoute = async ({ locals, redirect }) => {
  const ok = await locals.adminSession!.login()
  return redirect(ok ? '/admin' : '/admin/login?error=1', 303)
}
