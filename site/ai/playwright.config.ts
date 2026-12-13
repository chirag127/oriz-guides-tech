import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  timeout: 45_000,
  use: { baseURL: 'http://127.0.0.1:4324' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npx astro preview --host 127.0.0.1 --port 4324',
    url: 'http://127.0.0.1:4324/blog/ai/',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
})
