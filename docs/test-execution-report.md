# Test Execution Report
| ID | Tipo | Fecha | Resultado | Estado |
|---|---|---|---|---|
| TC-01, TC-03, TC-05 | Manual exploratorio | 15 dic 2026 | Segundo plano, pantalla bloqueada y controles Android funcionan en el equipo QA | PASS (contra lo reportado por el desarrollador) |
| TC-02 | Manual exploratorio | 15 dic 2026 | WhatsApp baja el volumen de la radio (ducking) | NEEDS REVIEW (no cubierto por lo reportado; falta evidencia) |
| TC-04 | Manual exploratorio | 15 dic 2026 | YouTube Shorts corta la radio tras unos momentos y no reanuda sola | FAIL (reproduce el problema reportado) |
| AUTO-01..AUTO-05 | Playwright | 19 dic 2026 | No pudieron cargar la app: `net::ERR_TUNNEL_CONNECTION_FAILED` en Chromium headless del entorno; además la URL responde 302 a login de Google (evidencia curl) | **BLOCKED** |
| HARNESS-01 | Playwright (página local) | 19 dic 2026 | Verificó `paused/currentTime` reales de un `<audio>` | PASS (valida el harness, **no** la app) |
| IPHONE-01 | Manual (iPhone 16, Chrome) | 25 dic 2026 | Carga/reproduce OK; segundo plano con controles en Centro de control; cambio de canción automático; YouTube detiene la radio (cede audio); ver docs/iphone-test-2026-12-25.md | PASS en segundo plano/controles; FAIL en YouTube (reproduce lo reportado) |
Reporte Playwright: `reports/playwright-results.json` y `reports/html/`. Ningún resultado de la app fue simulado.
