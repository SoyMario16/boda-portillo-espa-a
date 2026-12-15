// One availability probe. Never log a URL, response body, cookies or exceptions.
import { performance } from 'node:perf_hooks'

const started = performance.now()
let ok = false
let status = 0
try {
  const site = new URL(process.env.MONITOR_ORIGIN ?? '')
  if (site.protocol !== 'https:' || site.href !== site.origin + '/') throw Error()
  const response = await fetch(new URL('/api/health', site), {
    redirect: 'error', signal: AbortSignal.timeout(10000), cache: 'no-store',
  })
  status = response.status
  ok = status === 200 && /no-store/.test(response.headers.get('cache-control') ?? '') &&
    (await response.json()).status === 'ok'
} catch {
  ok = false
}
console.log(JSON.stringify({ time: new Date().toISOString(), ok, status, ms: Math.round(performance.now() - started) }))
if (!ok) process.exitCode = 1
