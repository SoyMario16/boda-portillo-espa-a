import { expect, it } from 'vitest'
import { permitted } from '../../src/domain/admin'

it('reserva la gestión y exportación para el administrador', () => {
  for (const action of ['session', 'record', 'manage', 'export'] as const) {
    expect(permitted('admin', action)).toBe(true)
    expect(permitted('operator', action)).toBe(['session', 'record'].includes(action))
    for (const invalid of [undefined, null, true, 'owner', { admin: true }]) {
      expect(permitted(invalid, action)).toBe(false)
    }
  }
})
