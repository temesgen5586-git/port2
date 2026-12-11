import { defineConfig } from '@playwright/test';

const port = 3100;
// Optional: point at a locally installed Chromium (set PW_CHROMIUM_PATH). Normally `npx playwright install chromium` is enough.
const executablePath = process.env.PW_CHROMIUM_PATH || undefined;

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 45_000,
  fullyParallel: true,
  workers: 4,
  reporter: [['list']],
  use: { baseURL: `http://localhost:${port}`, trace: 'off', launchOptions: executablePath ? { executablePath } : {} },
  webServer: { command: `npx next start -p ${port}`, url: `http://localhost:${port}`, reuseExistingServer: true, timeout: 60_000 },
});
