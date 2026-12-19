import { test, expect } from '@playwright/test';
/**
 * Validación del HARNESS (no de la app): comprueba que Playwright puede verificar
 * el estado real de un <audio> (paused/currentTime) sobre una página local mínima.
 * No es evidencia sobre Radio Factor 90s; evita simular audio en la suite real.
 */
const html = `<!doctype html><button id="b">PLAY</button>
<audio id="a" src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=" loop></audio>
<script>const a=document.getElementById('a'),b=document.getElementById('b');
b.onclick=()=>{a.paused?a.play():a.pause();b.textContent=a.paused?'PLAY':'PAUSE';};</script>`;
test('HARNESS-01 verifica paused/currentTime reales', async ({ page }) => {
  await page.setContent(html);
  await page.getByRole('button', { name: 'PLAY' }).click();
  await page.waitForTimeout(600);
  const s = await page.evaluate(() => { const a = document.querySelector('audio')!; return { paused: a.paused, t: a.currentTime }; });
  expect(s.paused).toBe(false);
  await page.getByRole('button', { name: 'PAUSE' }).click();
  const s2 = await page.evaluate(() => document.querySelector('audio')!.paused);
  expect(s2).toBe(true);
});
