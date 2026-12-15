import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto'
import { hashInvitationToken, isInvitationToken } from './invitation-token'

function keyBytes(key: string | undefined) {
  if (!key || !isInvitationToken(key)) throw Error('Falta la clave de entrega.')
  return Buffer.from(key, 'base64url')
}

function context(event: string, digest: string) {
  return Buffer.from(JSON.stringify(['invitation-v1', event, digest]))
}

export function seal(key: string | undefined, event: string, token: string) {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', keyBytes(key), iv)
  cipher.setAAD(context(event, hashInvitationToken(token)))
  const body = Buffer.concat([cipher.update(token, 'ascii'), cipher.final()])
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString('base64url')
}

export function unseal(key: string | undefined, event: string, digest: string, sealed: string) {
  const raw = Buffer.from(sealed, 'base64url')
  const cipher = createDecipheriv('aes-256-gcm', keyBytes(key), raw.subarray(0,12))
  cipher.setAAD(context(event, digest))
  cipher.setAuthTag(raw.subarray(12,28))
  const token = Buffer.concat([cipher.update(raw.subarray(28)), cipher.final()]).toString('ascii')
  if (!isInvitationToken(token) || hashInvitationToken(token) !== digest) throw Error('Entrega inválida.')
  return token
}
