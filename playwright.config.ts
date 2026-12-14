import { defineConfig, devices } from '@playwright/test';

// Configuración de la suite E2E de Sauce Demo.
// Entorno declarado: sitio público de demostración de Sauce Labs.
// Trazabilidad: cada test declara en su título el ID de escenario (ESC-nnn) y de caso (CP-xxx).
const isHeaded = process.argv.includes('--headed');
const slowMo = process.env.SLOW_MO ? Number(process.env.SLOW_MO) : (isHeaded ? 700 : 0);

export default defineConfig({
  testDir: './tests',
  timeout: isHeaded ? 60_000 : 30_000,
  retries: 0,
  workers: isHeaded ? 1 : 2,
  reporter: [
    ['json', { outputFile: 'test-results/ejecucion-playwright.json' }],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    launchOptions: {
      slowMo,
    },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
