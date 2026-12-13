import { createHmac } from 'node:crypto'
import { isIP } from 'node:net'

export function invitationAccessKey(address: string, secret: Uint8Array): string {
  const version = isIP(address)
  if (!version || address.includes('%')) {
    throw new Error('No se pudo verificar el origen de la solicitud.')
  }

  const normalized = version === 6 ? new URL(`http://[${address}]`).hostname : address
  return createHmac('sha256', secret).update(normalized, 'ascii').digest('hex')
}
