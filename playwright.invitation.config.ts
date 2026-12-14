import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/preview',
  workers: 1,
  // Each compiled SSR module captures its own event configuration.
  projects: [
    { name: 'invitation', testMatch: 'invitation-ssr.spec.ts' },
    { name: 'admin', testMatch: 'admin-ssr.spec.ts' },
  ],
  use: { trace: 'off', screenshot: 'off', video: 'off' },
})
