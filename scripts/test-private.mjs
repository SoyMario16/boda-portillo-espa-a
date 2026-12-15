import { spawnSync } from 'node:child_process'
import { randomBytes, randomUUID } from 'node:crypto'

function npm(args, env = process.env, capture = false) {
  const result = spawnSync(process.execPath, [process.env.npm_execpath, ...args], {
    env, encoding: 'utf8', stdio: capture ? 'pipe' : 'inherit',
  })
  if (result.status !== 0) throw new Error('Falló npm ' + args.join(' '))
  return result.stdout
}

// Only the disposable local stack. Never print status or persist its credentials.
const cli = ['exec', '--offline', '--', 'supabase']
const local = JSON.parse(npm([...cli, 'status', '-o', 'json'], process.env, true))
const secret = local.SECRET_KEY || local.SERVICE_ROLE_KEY
const publishable = local.PUBLISHABLE_KEY || local.ANON_KEY
if (local.API_URL !== 'http://127.0.0.1:54321' || !secret || !publishable) {
  throw new Error('Se requiere Supabase local con Auth y REST.')
}
const env = {
  ...process.env,
  SITE_URL: 'https://invitacion.example',
  WHATSAPP_NUMBER: '12025550100',
  SUPABASE_URL: local.API_URL,
  SUPABASE_SECRET_KEY: secret,
  SUPABASE_PUBLISHABLE_KEY: publishable,
  TEST_SUPABASE_URL: local.API_URL,
  TEST_SUPABASE_SECRET_KEY: secret,
  TEST_SUPABASE_PUBLISHABLE_KEY: publishable,
  INVITATION_EVENT_ID: randomUUID(),
  INVITATION_RATE_LIMIT_SECRET: randomBytes(32).toString('base64url'),
  INVITATION_DELIVERY_KEY: randomBytes(32).toString('base64url'),
}
if (process.argv.includes('--pilot')) {
  env.SITE_URL = 'http://127.0.0.1:57473'
  npm(['run', 'build'], env)
  Object.assign(process.env, env)
  await import('./pilot.mjs')
} else {
  runTests(process.argv.includes('--visual'))
}

function runTests(visual) {
  if (!visual) {
    npm([...cli, 'test', 'db'])
    npm(['exec', '--offline', '--', 'vitest', 'run', '--config', 'vitest.integration.config.ts'], env)
  }
  npm(['run', 'build'], env)
  npm(['exec', '--offline', '--', 'playwright', 'test', '--config', 'playwright.invitation.config.ts',
    ...(visual ? ['--grep', 'QA móvil'] : [])], { ...env, VISUAL_REPORT: visual ? '1' : '0' })
}
