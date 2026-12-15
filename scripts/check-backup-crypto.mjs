import { randomBytes } from 'node:crypto'
import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { seal, openBackup } from './backup-preview.mjs'

test('cifrado autenticado, nonce independiente y rechazo de alteraciones', () => {
  const key = randomBytes(32)
  const plain = Buffer.from('Fixture sintético sin invitados reales')
  const data = seal(plain, key)
  assert.deepEqual(openBackup(data,key),plain)
  assert.equal(data.includes(plain),false)
  assert.notDeepEqual(data,seal(plain,key))
  assert.throws(() => openBackup(data,randomBytes(32)))
  assert.throws(() => openBackup(data.subarray(0,20),key))
  for (const offset of [0,36,50,data.length-1]) {
    const bad = Buffer.from(data)
    bad[offset] ^= 1
    assert.throws(() => openBackup(bad,key))
  }
})
