import { defineConfig } from '@playwright/test';

const systemChromium = process.env.QUALITY_CHROMIUM_PATH;
export default defineConfig({
  testDir: './tests/quality',
  testMatch: '**/*.pw.mjs',
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 2,
  timeout: 90_000,
  outputDir: 'quality-results/browser',
  reporter: [['list'], ['json', { outputFile: 'quality-results/playwright.json' }]],
  use: {
    baseURL: 'http://127.0.0.1:4173/NowWork/',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
    reducedMotion: 'reduce',
  },
  projects: ['chromium', 'firefox', 'webkit'].map(browserName => ({
    name: browserName,
    use: { browserName, ...(browserName === 'chromium' && systemChromium
      ? { launchOptions: { executablePath: systemChromium } } : {}) },
  })),
  webServer: {
    command: 'node scripts/quality/serve.mjs',
    url: 'http://127.0.0.1:4173/NowWork/',
  },
});
