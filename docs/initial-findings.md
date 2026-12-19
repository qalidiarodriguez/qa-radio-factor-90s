# Initial Findings
## Observado (evidencia propia)
En el teléfono de la QA la web siguió sonando en segundo plano y con pantalla bloqueada, con controles multimedia Android visibles; WhatsApp bajó su volumen (ducking). Hallazgo: tras interactuar/pausar un Short de YouTube, la radio dejó de escucharse y no se reanudó sola (TC-04).
## Reportado por el desarrollador (sin evidencia propia)
En su Xiaomi 14T Pro/Android 16 la radio se detiene al abrir videos de Facebook/YouTube/TikTok, se apaga a los minutos con pantalla apagada y su APK no muestra indicador tipo Spotify. Su app anterior (AppCreator24) sí sonaba de fondo; Play Store rechazó esa app anterior; su web ya está inaugurada y quiere renovar la app el próximo año.
## Hipótesis / causa raíz probable (a validar)
Una web de AI Studio, aun envuelta como APK, no tiene *foreground service* nativo de Android (lo que usan Spotify/AppCreator24). Depende del foco de audio y de la gestión de batería del fabricante: por eso pasa en un equipo y falla en el Xiaomi. La MediaSession web explica los controles visibles en el equipo QA. No es necesariamente un bug de código: es una limitación de plataforma.
## Recomendaciones
1. Web: MediaSession completa (metadata, play/pausa), reanudar tras interrupción cuando el foco vuelva, mensaje claro si el navegador pausa. 2. Fondo real tipo Spotify: app nativa o Capacitor/Cordova con plugin de audio en segundo plano + foreground service. 3. Validar en matriz de dispositivos (incl. Xiaomi) antes de prometer fondo continuo. 4. Publicación: PWA instalable desde su web; Play Store exige cumplir políticas (revisar motivo del rechazo anterior).
