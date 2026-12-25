# Test Plan — Radio Factor 90s (evaluación QA)
**Fecha:** 19 dic 2026 · **QA:** Lidia Pamela Rodríguez Vigueras · **Producto:** web app de radio creada por un tercero con Google AI Studio · **URL:** https://aistudio.google.com/apps/2206abb0-11af-4a09-bc1a-1fbba05aaaf7
## Objetivo
Evaluar si la radio sigue sonando mientras el usuario usa el teléfono (segundo plano, pantalla bloqueada, interrupciones de audio, controles Android) y documentar hallazgos con evidencia. Sin modificar el producto.
## Alcance
- Dentro: pruebas exploratorias manuales en Android (ya ejecutadas, TC-01..TC-05), análisis de requisitos/cobertura, automatización web con Playwright (carga, reproductor, play/pausa, estado real del `<audio>`, errores visibles).
- Fuera: modificar código/AI Studio, publicar/desplegar, pruebas destructivas, automatizar comportamiento del SO Android con Playwright.
## Entorno
- Manual: teléfono Android de la QA, Chrome, 15 dic 2026 (~07:32–07:45). Modelo: A15 (confirmado por la QA el 19 dic 2026). Versión de Android: 16 (confirmado por la QA el 19 dic 2026).
- Referencia del desarrollador: Xiaomi 14T Pro, Android 16 (reporte verbal, sin evidencia propia).
- Automatización: Playwright + Chromium headless, viewport móvil 412×915, 19 dic 2026.
## Estrategia
Exploratorio manual para comportamiento del SO; automatización solo para UI/estado web verificable. Estados: NOT RUN / PASS / FAIL / BLOCKED / NEEDS REVIEW. Criterio de aceptación (reportado por el desarrollador en las capturas que compartió la QA, 19 dic 2026): la radio debe seguir sonando en segundo plano y con la pantalla apagada, no detenerse al abrir videos de Facebook/YouTube/TikTok, y mostrar un indicador/controles tipo Spotify. Contra ese criterio se marca PASS/FAIL; NEEDS REVIEW solo cuando el comportamiento no está cubierto por lo que él reportó.
## Riesgos
Muro de login de Google en la URL de AI Studio; diferencias de gestión de batería/foco de audio entre fabricantes Android; stream en vivo variable (la canción cambia, no es oráculo estable).

- Prueba adicional planificada (19 dic 2026): la QA probará también en un iPhone (comparación iOS vs Android), para comparar comportamiento iOS vs Android. Resultado: ejecutada el 25 dic 2026 en iPhone 16 (Chrome) por Vic; ver docs/iphone-test-2026-12-25.md.
