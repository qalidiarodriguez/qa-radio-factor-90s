import { defineConfig, devices } from '@playwright/test';
import * as os from 'os';
import * as path from 'path';

// Chromium preinstalado en el entorno (evita descargar navegadores).
const executablePath = path.join(os.homedir(), '.cache/ms-playwright/chromium-1255/chrome-linux64/chrome');
// Proxy de salida del entorno, si existe (sin credenciales en el repo: se lee del ambiente).
const proxyUrl = process.env.https_proxy || process.env.HTTPS_PROXY;
let proxy: { server: string; username?: string; password?: string } | undefined;
if (proxyUrl) {
  const p = new URL(proxyUrl);
  proxy = { server: `${p.protocol}//${p.host}`, username: decodeURIComponent(p.username), password: decodeURIComponent(p.password) };
}
export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  retries: 0,
  reporter: [
    ['list'],
    ['json', { outputFile: 'reports/playwright-results.json' }],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
  ],
  use: {
    baseURL: process.env.RADIO_URL || 'https://aistudio.google.com/apps/2206abb0-11af-4a09-bc1a-1fbba05aaaf7',
    viewport: { width: 412, height: 915 }, // móvil, como las pruebas manuales
    screenshot: 'on',
    trace: 'retain-on-failure',
    launchOptions: { executablePath, proxy, args: ['--autoplay-policy=no-user-gesture-required'] },
  },
  projects: [{ name: 'chromium-mobile', use: { ...devices['Pixel 7'] } }],
});
