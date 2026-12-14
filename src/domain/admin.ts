export type AdminRole = 'admin' | 'operator'
export type Permission = 'session' | 'manage' | 'export' | 'record'

export function permitted(role: unknown, permission: Permission): role is AdminRole {
  switch (permission) {
    case 'session':
    case 'record':
      return role === 'admin' || role === 'operator'
    case 'manage':
    case 'export':
      return role === 'admin'
    default:
      return false
  }
}
