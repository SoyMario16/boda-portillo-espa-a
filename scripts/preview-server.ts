import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'

type Handler = (request: Request, context: { ip: string }) => Promise<Response>

export async function startPreview(invoke: Handler, siteUrl: string, addressForRequest: () => string, port = 0) {
  const dist = resolve('dist')
  let origin: string
  const mime = new Map([
    ['.css', 'text/css'], ['.js', 'text/javascript'], ['.png', 'image/png'],
    ['.svg', 'image/svg+xml'], ['.woff2', 'font/woff2'], ['.webp', 'image/webp'], ['.mp3', 'audio/mpeg'],
  ])
  const server = createServer(async (request, outgoing) => {
    try {
      const requestUrl = new URL(request.url ?? '/', origin)
      if (request.headers.host !== new URL(origin).host || requestUrl.origin !== origin) {
        outgoing.writeHead(403).end()
        return
      }
      const file = resolve(dist, `.${decodeURIComponent(requestUrl.pathname)}`)
      const contentType = mime.get(extname(file))
      if (contentType && file.startsWith(dist + sep)) {
        outgoing.writeHead(200, { 'Content-Type': contentType })
        outgoing.end(await readFile(file))
        return
      }
      const headers = new Headers(Object.entries(request.headers).flatMap(([key, value]) =>
        typeof value === 'string' ? [[key, value]] : []))
      // Translate only the exact loopback origin to the configured test site.
      if (headers.get('origin') === origin) headers.set('origin', new URL(siteUrl).origin)
      const chunks: Buffer[] = []
      if (request.method === 'POST') {
        let size = 0
        for await (const chunk of request) {
          size += chunk.length
          if (size > 2048) {
            outgoing.writeHead(413).end()
            return
          }
          chunks.push(chunk)
        }
      }
      const body = chunks.length ? Buffer.concat(chunks) : undefined
      const response = await invoke(new Request(requestUrl, { method: request.method, headers, body }), {
        ip: addressForRequest(),
      })
      outgoing.writeHead(response.status, Object.fromEntries(response.headers))
      outgoing.end(Buffer.from(await response.arrayBuffer()))
    } catch {
      if (!outgoing.headersSent) outgoing.writeHead(500)
      outgoing.end()
    }
  })
  await new Promise<void>((ready, reject) => {
    server.once('error', reject)
    server.listen(port, '127.0.0.1', ready)
  })
  const address = server.address()
  if (!address || typeof address === 'string') throw new Error('No se pudo iniciar la vista previa local.')
  origin = `http://127.0.0.1:${address.port}`
  return { server, origin }
}
