import { expect, it } from 'vitest'
import { permitted } from '../../src/domain/admin'

it('solo el administrador puede realizar todas las operaciones', () => {
  for (const action of ['session', 'record', 'manage', 'export'] as const) {
    expect(permitted('admin', action)).toBe(true)
    expect(permitted('operator', action)).toBe(false)
    for (const invalid of [undefined, null, true, 'owner', { admin: true }]) {
      expect(permitted(invalid, action)).toBe(false)
    }
  }
})
