# Evidence Register
| Archivo | Caso | Descripción | Origen |
|---|---|---|---|
| evidence/TC01-app-en-vivo-0732.png | TC-01 | App En Vivo, "ITALO DISCO & HI-NRG", 7:32 a.m. | Captura QA |
| evidence/TC03-pantalla-bloqueada-0736.png | TC-03 | Pantalla bloqueada 07:36 con control multimedia | Captura QA |
| evidence/TC05-panel-notificaciones-0737-a.png / -b.png | TC-05 | Panel 15 dic 7:37, "It's my life" Bon Jovi | Capturas QA |
| evidence/TC01-TC04-TC05-grabacion-15dic-0745.mp4 | TC-01/04/05 | Grabación: radio, cortina con control, Shorts, regreso | Video QA |
| evidence/auto-bloqueo-login-302.txt | AUTO-01 | curl: 302 a accounts.google.com | Automatización |
| reports/playwright-results.json, reports/html/ | AUTO/HARNESS | Reporte de ejecución 19 dic 2026 | Playwright |
**Pendiente:** evidencia específica TC-02; modelo/versión Android del teléfono QA; capturas AUTO (bloqueadas por login/red); evidencia en Xiaomi del desarrollador.

**Nota de publicación (19 dic 2026):** las capturas y el video de evidencia se conservan localmente y no se publican en el repositorio por privacidad (contienen notificaciones personales y pantalla bloqueada). En el repo solo va la evidencia textual de automatización.

## Evidencia pública (evidence-public/, 19 dic 2026)
Recortes deterministas (PIL) de las capturas/video de la QA, verificados visualmente, sin datos privados. Son las únicas imágenes publicadas en el repositorio; los originales completos quedan locales en evidence/ (privados, no se suben).
| Archivo | Caso | Descripción |
|---|---|---|
| evidence-public/TC01-app-en-vivo.png | TC-01 | Solo contenido de la app En Vivo, sin barra de estado ni banner |
| evidence-public/TC05-control-multimedia-panel.png | TC-05 | Solo tarjeta de control multimedia del panel, sin WiFi/notificaciones |
| evidence-public/TC03-control-multimedia-bloqueo.png | TC-03 | Solo tarjeta multimedia en bloqueo, sin foto de fondo |
| evidence-public/TC04-regreso-a-la-app-video.png | TC-04 | Fotograma del video al regresar a la app ("Let's Get Loud"), solo contenido de la app |
Excluido del video: fotogramas de Shorts y pantalla de inicio con fotos familiares; no se publican.
