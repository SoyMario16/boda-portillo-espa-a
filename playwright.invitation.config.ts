import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/preview',
  workers: 1,
  use: { trace: 'off', screenshot: 'off', video: 'off' },
})
