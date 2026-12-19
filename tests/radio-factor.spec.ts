import { test, expect, Page } from '@playwright/test';

/**
 * Radio Factor 90s — automatización web (Fase 3).
 * Alcance: carga, reproductor, play/pausa, estado real del <audio>, errores visibles.
 * Fuera de alcance (requiere dispositivo Android físico): segundo plano del SO,
 * pantalla bloqueada, foco de audio entre apps, controles multimedia de Android.
 * Esos comportamientos ya fueron probados manualmente (TC-01..TC-05).
 */

async function gotoApp(page: Page) {
  const response = await page.goto('', { waitUntil: 'domcontentloaded' });
  return response;
}

/** Estado real del elemento <audio>, sin inferirlo del texto de la UI. */
async function audioState(page: Page) {
  return page.evaluate(() => {
    const a = document.querySelector('audio');
    if (!a) return null;
    return { paused: a.paused, currentTime: a.currentTime, readyState: a.readyState, src: a.currentSrc || a.src, error: a.error?.message ?? null };
  });
}

test.describe('Radio Factor 90s — web', () => {
  test('AUTO-01 carga la aplicación sin muro de login', async ({ page }) => {
    const response = await gotoApp(page);
    await page.waitForTimeout(5_000);
    await page.screenshot({ path: 'evidence/auto-01-carga.png' });
    // Si Google redirige a login, la app no es automatizable sin credenciales: BLOCKED honesto.
    expect(page.url(), 'La URL redirigió a login de Google; automatización BLOCKED sin credenciales').not.toContain('accounts.google.com');
    expect(response?.status()).toBeLessThan(400);
    await expect(page.getByText(/Radio Factor 90s/i).first()).toBeVisible();
  });

  test('AUTO-02 reproductor disponible con botón PLAY/PAUSE', async ({ page }) => {
    await gotoApp(page);
    const playButton = page.getByRole('button', { name: /play|pause|reproducir|pausar/i }).first();
    await expect(playButton).toBeVisible({ timeout: 15_000 });
    await page.screenshot({ path: 'evidence/auto-02-reproductor.png' });
  });

  test('AUTO-03 play inicia el elemento audio (estado real)', async ({ page }) => {
    await gotoApp(page);
    await page.getByRole('button', { name: /play|reproducir/i }).first().click();
    await page.waitForTimeout(4_000);
    const state = await audioState(page);
    await page.screenshot({ path: 'evidence/auto-03-play.png' });
    expect(state, 'No se encontró elemento <audio> en el DOM').not.toBeNull();
    expect(state!.paused).toBe(false);
    expect(state!.currentTime).toBeGreaterThan(0);
  });

  test('AUTO-04 pausa detiene el elemento audio (estado real)', async ({ page }) => {
    await gotoApp(page);
    const button = page.getByRole('button', { name: /play|pause|reproducir|pausar/i }).first();
    await button.click();
    await page.waitForTimeout(3_000);
    await button.click();
    await page.waitForTimeout(1_000);
    const state = await audioState(page);
    await page.screenshot({ path: 'evidence/auto-04-pausa.png' });
    expect(state).not.toBeNull();
    expect(state!.paused).toBe(true);
  });

  test('AUTO-05 sin errores visibles ni errores de consola críticos', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await gotoApp(page);
    await page.waitForTimeout(5_000);
    await page.screenshot({ path: 'evidence/auto-05-errores.png' });
    await expect(page.getByText(/error|no se pudo|sin conexión/i).first()).toBeHidden();
    expect(errors).toEqual([]);
  });
});
