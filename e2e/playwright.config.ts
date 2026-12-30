import { defineConfig, devices } from '@playwright/test';

const PORT = 3100;
const isCI = Boolean(process.env.CI);

// Runs against the production build, so run `pnpm build` first.
export default defineConfig({
  testDir: './tests',
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'node dist/server.js',
    cwd: '../apps/api',
    url: `http://localhost:${PORT}/healthz`,
    env: {
      PORT: String(PORT),
      LOG_LEVEL: 'warn',
      WEB_DIST_PATH: '../web/dist',
      DATABASE_URL:
        process.env.TEST_DATABASE_URL ??
        'postgresql://expenses:expenses@localhost:5433/expenses_test',
    },
  },
});
