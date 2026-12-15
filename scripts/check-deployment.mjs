import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'

// Exercise the Netlify build locally. Only synthetic reserved domains are used.
const env = {
  ...process.env, CONTEXT: 'deploy-preview', URL: 'https://site.example',
  DEPLOY_PRIME_URL: 'https://preview.example', PRODUCTION_DB_ORIGIN: 'https://production-db.example',
  PREVIEW_DB_ORIGIN: 'https://test-db.example',
}
const node = (args, runtime) => execFileSync(process.execPath, args, { env: runtime, stdio: 'inherit' })
if (!process.argv.includes('--invoke')) {
  node(['scripts/netlify-build.mjs'], env)
  for (const database of [env.PREVIEW_DB_ORIGIN, env.PRODUCTION_DB_ORIGIN, '']) {
    node(['scripts/check-deployment.mjs', '--invoke'], { ...env, SUPABASE_URL: database })
  }
} else {
  const { default: invoke } = await import('../.netlify/v1/functions/ssr/ssr.mjs')
  const allowed = process.env.SUPABASE_URL === env.PREVIEW_DB_ORIGIN
  const response = await invoke(new Request(env.DEPLOY_PRIME_URL + '/api/health'), { ip: '192.0.2.50' })
  assert.equal(response.status, allowed ? 200 : 503)
  assert.match(response.headers.get('cache-control') ?? '', /no-store/)
  if (allowed) {
    assert.deepEqual(await response.json(), { status: 'ok' })
    const home = await invoke(new Request(env.DEPLOY_PRIME_URL), { ip: '192.0.2.50' })
    const html = await home.text()
    assert.equal(home.status, 200)
    assert.equal(html.includes(env.DEPLOY_PRIME_URL + '/og/'), true)
    assert.match(html, /abre el enlace privado/)
    assert.doesNotMatch(html, /Verificación técnica|Comprobar React|\/i\//)
  }
  console.log('SSR · HTTP', response.status, '· no-store')
}
