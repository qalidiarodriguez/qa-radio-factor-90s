# Prueba en iPhone — 25 dic 2026

**Dispositivo:** iPhone 16 · **Navegador:** Chrome · **Fecha:** 25 de diciembre de 2026
**Ejecutada por:** Vic (esposo de la QA), grabación de pantalla. Resumen preparado por su Muse con él y entregado a la QA el mismo día.
**Evidencia:** `evidence/IPHONE-20261225-video-2.mp4`, `evidence/IPHONE-20261225-video-3.mp4`, `evidence/IPHONE-20261225-video-4.mp4` (privados, no se publican).
**Excluido:** un primer video en el que no abrió el enlace; en palabras de Vic: «El primer video es que no abrió el enlace así que no cuentes ese».

## Resultados observados
- Carga y reproduce sin problema.
- Segundo plano: sigue sonando al minimizar el navegador, con controles en el Centro de control.
- Cambio de canción automático.
- Al reproducir un video de YouTube, la radio se detiene sola (cede el audio). Aclaración de Vic: «No le di pausa dejo de sonar cuando abrí un video de YouTube».
- Para detenerla por completo sin abrir otra app, hay que pausarla en el Centro de control o cerrar la pestaña.

## Comparación con Android (TC-01..TC-05, 15 dic 2026)
- Segundo plano y control multimedia: funciona en ambos (Android: panel de notificaciones y pantalla bloqueada; iPhone: Centro de control).
- YouTube: en ambos la radio se corta al ver un video de YouTube y no reanuda sola; en Android tarda un poco en cortarse, en iPhone se detuvo al abrir el video.
- Contra el criterio reportado por el desarrollador: **PASS** en segundo plano y controles; **FAIL** en YouTube, porque la radio se detiene y no reanuda sola, igual que en Android.
