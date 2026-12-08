// Pruebas de extremo a extremo y de accesibilidad (axe) sobre el build estático.
// Requiere `npm run build` antes: el servidor de pruebas es `astro preview`.
import { defineConfig, devices } from '@playwright/test';

// En la nube de Claude Code hay un Chromium preinstalado; en CI se instala con Playwright.
const chromium = process.env['PW_CHROMIUM'];

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: process.env['CI'] ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4321',
    trace: 'off',
    ...(chromium ? { launchOptions: { executablePath: chromium } } : {}),
  },
  projects: [
    { name: 'movil', use: { ...devices['Pixel 7'] } },
    { name: 'escritorio', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: 'npx astro preview --port 4321',
    url: 'http://localhost:4321/',
    reuseExistingServer: !process.env['CI'],
    timeout: 60_000,
  },
});
