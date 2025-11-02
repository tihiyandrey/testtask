import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  timeout: 30000,
  use: {
    baseURL: 'https://www.linkedin.com',
    headless: true,
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [{
    name: 'chromium',
    use: {...devices['Desktop Chrome'] },
  }, ],
});