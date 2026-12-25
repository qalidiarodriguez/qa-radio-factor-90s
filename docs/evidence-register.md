# Evidence Register
**Carpeta de evidencia en Drive (privada, acceso solo con autorización de la QA):** https://drive.google.com/drive/folders/1yvZkT8BJaa7eqWpvRihrJjfl4GDR_aY3
Contiene las 6 imágenes públicas con notificaciones tapadas y los 3 videos de la prueba en iPhone del 25 dic 2026.
| Archivo | Caso | Descripción | Origen |
|---|---|---|---|
| evidence/TC01-app-en-vivo-0732.png | TC-01 | App En Vivo, "ITALO DISCO & HI-NRG", 7:32 a.m. | Captura QA |
| evidence/TC03-pantalla-bloqueada-0736.png | TC-03 | Pantalla bloqueada 07:36 con control multimedia | Captura QA |
| evidence/TC05-panel-notificaciones-0737-a.png / -b.png | TC-05 | Panel 15 dic 7:37, "It's my life" Bon Jovi | Capturas QA |
| evidence/TC01-TC04-TC05-grabacion-15dic-0745.mp4 | TC-01/04/05 | Grabación: radio, cortina con control, Shorts, regreso | Video QA |
| evidence/auto-bloqueo-login-302.txt | AUTO-01 | curl: 302 a accounts.google.com | Automatización |
| reports/playwright-results.json, reports/html/ | AUTO/HARNESS | Reporte de ejecución 19 dic 2026 | Playwright |
| evidence/IPHONE-20261225-video-2.mp4 / -3.mp4 / -4.mp4 | IPHONE-01 | Grabaciones de pantalla iPhone 16 (Chrome), 25 dic 2026; un primer video sin abrir el enlace quedó excluido por indicación de quien probó | Video (Vic) |
| evidence/AISTUDIO-20261225-1-vista-previa.pdf / -2-mediasession.pdf / -3-manifest.pdf / -4-boton-instalar.pdf | Inspección AI Studio | Capturas de la revisión en solo lectura de la app en AI Studio, 25 dic 2026, con la cuenta de la QA y su verificación; sin modificar nada | Capturas (Musa) |
| evidence/AISTUDIO-20261225-grabacion-lidia.mp4 | Inspección AI Studio | Grabación de pantalla de la QA viendo la revisión junto a Musa, 25 dic 2026 | Video QA |
**Pendiente:** evidencia específica TC-02; modelo/versión Android del teléfono QA; capturas AUTO (bloqueadas por login/red); evidencia en Xiaomi del desarrollador.

**Nota de publicación (19 dic 2026):** las capturas y el video de evidencia se conservan localmente y no se publican en el repositorio por privacidad (contienen notificaciones personales y pantalla bloqueada). En el repo solo va la evidencia textual de automatización.

## Evidencia pública (evidence-public/, 19 dic 2026)
Pantallas COMPLETAS (720×1600) de las capturas/video de la QA, verificadas visualmente. Criterio de la QA: se ven hora, WiFi y la foto de fondo de la pantalla bloqueada (aprobada por ella) porque sirven de evidencia; solo se tapan con franjas sólidas las notificaciones ajenas a la prueba. Los originales sin tapar quedan locales en evidence/ (privados, no se suben). Las imágenes se suben al repo manualmente (el conector solo admite texto).
| Archivo | Caso | Descripción |
|---|---|---|
| evidence-public/TC01-app-en-vivo.png | TC-01 | Pantalla completa, app En Vivo 7:32 a.m. |
| evidence-public/TC03-control-multimedia-bloqueo.png | TC-03 | Pantalla bloqueada completa 07:36, foto de fondo aprobada por la QA, control multimedia visible |
| evidence-public/TC05-control-multimedia-panel.png | TC-05 | Panel completo 15 dic 7:37; franjas sobre notificación personal y clima; WiFi/hora/tarjeta multimedia visibles |
| evidence-public/TC05-control-multimedia-panel-2.png | TC-05 | Panel completo, segunda captura; franjas sobre notificaciones de clima |
| evidence-public/TC04-shorts-durante-radio-video.png | TC-04 | Fotograma del video: YouTube Shorts mientras la radio sonaba, 7:45 a.m. |
| evidence-public/TC04-regreso-a-la-app-video.png | TC-04 | Fotograma del video al regresar a la app ("Let's Get Loud"), pantalla completa |
Excluido del video: fotogramas de pantalla de inicio con fotos familiares; no se publican.
| evidence/XIAOMI-20261225-jano.mp4 | TC-13 (Xiaomi del desarrollador) | Grabación de pantalla enviada por Jano el 25 dic 2026: abre la radio desde su ícono instalado en su Xiaomi 14T Pro, suena «Aquí» de La Ley, sale a la pantalla principal y entra a Facebook/Reels. Evidencia del desarrollador, privada, en la carpeta de Drive compartida con él. |
