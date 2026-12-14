declare namespace App {
  interface Locals {
    admin?: { role: import('./domain/admin').AdminRole; eventId: string; userId: string }
    adminSession?: ReturnType<typeof import('./server/auth/session').adminSession>
  }
}
