export type AdminRole = 'admin'
export type Permission = 'session' | 'manage' | 'export' | 'record'

export function permitted(role: unknown, permission: Permission): role is AdminRole {
  switch (permission) {
    case 'session':
    case 'record':
    case 'manage':
    case 'export':
      return role === 'admin'
    default:
      return false
  }
}
