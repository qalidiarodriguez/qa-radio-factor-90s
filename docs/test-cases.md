# Test Cases — Radio Factor 90s
## Ejecutados manualmente por la QA (15 dic 2026)
### TC-01 Reproducción en segundo plano — PASS
Precondición: app abierta en Chrome Android, radio sonando. Pasos: minimizar Chrome, cambiar de app. Esperado (requisito del desarrollador): sigue sonando. Observado: continuó reproduciéndose; grabación muestra regreso a la app con otra canción ("Let's Get Loud"). Evidencia: `evidence/TC01-app-en-vivo-0732.png`, video.
### TC-02 Interrupción por audio de WhatsApp — NEEDS REVIEW
Pasos: con radio sonando, abrir WhatsApp y reproducir un audio. Observado: el volumen de la radio bajó automáticamente (ducking) y se escuchó WhatsApp. Evidencia: relato de la QA; **captura/video específico: pendiente**.
### TC-03 Pantalla bloqueada — PASS
Pasos: iniciar radio, bloquear pantalla. Observado: siguió sonando y apareció control multimedia en pantalla bloqueada ("It's my life" — Bon Jovi, 07:36). Evidencia: `evidence/TC03-pantalla-bloqueada-0736.png`.
### TC-04 YouTube Shorts — FAIL (reproduce lo reportado por el desarrollador)
Pasos: radio sonando, abrir Shorts, interactuar y pausar el video, reproducirlo de nuevo. Observado: al inicio la radio continuó; al pausar el video la radio dejó de escucharse y **no se reanudó automáticamente** al reproducir el video. Evidencia: video de grabación.
### TC-05 Controles multimedia de Android — PASS
Pasos: abrir panel de notificaciones. Observado: control multimedia visible con canción y botón pausa (07:37). Evidencia: `evidence/TC05-panel-notificaciones-0737-a.png`, `-b.png`, video ("West End Girls").
## Nuevos propuestos (Fase 2, NOT RUN)
### Requieren dispositivo Android físico
- TC-06 Cambio entre apps sin otro audio (10 min) · TC-07 Video de Facebook con radio sonando · TC-08 Recuperación tras interrupción (llamada, WhatsApp, YouTube) · TC-09 Pausa/reanudar desde controles Android y pantalla bloqueada · TC-10 Reproducción prolongada pantalla bloqueada (30/60 min, batería) · TC-11 Pérdida y recuperación de conexión (Wi-Fi/datos, modo avión) · TC-12 Regreso a la app desde segundo plano (estado UI vs audio) · TC-13 Repetir TC-01/03/04 en Xiaomi/Android 16 del desarrollador.
### Web (automatizables, ver automation-strategy.md)
- AUTO-01 Carga sin muro de login · AUTO-02 Reproductor y botón PLAY/PAUSE visibles · AUTO-03 Play: `<audio>` no pausado y currentTime avanza · AUTO-04 Pausa: `<audio>` pausado · AUTO-05 Sin errores visibles/de consola.
