# Radio Factor 90s — Lo que probé, lo que observé y mis recomendaciones

Hola, Jano. Soy Lidia, QA Engineer. Probé tu radio tal como está, sin modificarla, en dos teléfonos: mi Android y un iPhone. Aquí te cuento en simple qué hice, qué pasó y qué te recomiendo.

## Lo que tú me contaste
En tu Xiaomi 14T Pro la radio se detiene cuando abres videos de Facebook, YouTube o TikTok, se apaga a los minutos con la pantalla apagada y no muestra un indicador como el de Spotify para controlarla.

## Lo que probé

### En mi Android (15 de diciembre de 2026)
1. Dejé la radio sonando y salí de la app para usar otras cosas.
2. Reproduje un audio de WhatsApp con la radio sonando.
3. Bloqueé la pantalla con la radio sonando.
4. Abrí YouTube Shorts con la radio sonando, pausé el video y lo reproduje de nuevo.
5. Abrí el panel de notificaciones para ver si aparecía el control de la radio.

### En un iPhone 16 (25 de diciembre de 2026)
1. Abrí la radio en Chrome y la dejé sonando.
2. Salí del navegador y revisé el Centro de control.
3. Abrí un video de YouTube con la radio sonando.

## Lo que observé

### Lo que sí funciona
- En mi Android la radio sigue sonando en segundo plano y con la pantalla bloqueada.
- En Android aparece el control de la radio en el panel de notificaciones y en la pantalla bloqueada, con el nombre de la canción y botón de pausa.
- En iPhone también sigue sonando en segundo plano y aparecen los controles en el Centro de control.
- En iPhone la canción cambia sola, sin tocar nada.
- Con un audio de WhatsApp, el volumen de la radio baja solo para que se escuche el audio.

### Lo que no funciona (lo mismo que te pasa a ti)
- Al abrir un video de YouTube, la radio se detiene y no vuelve a sonar sola. Pasó igual en Android y en iPhone.
- Para detener la radio por completo en iPhone hay que pausarla en el Centro de control o cerrar la pestaña.

## Lo que revisé por dentro (solo lectura, sin tocar nada)
Entré con mi cuenta al enlace que me diste y miré cómo está construida tu radio, acompañada de mi asistente Musa, que me ayudó a revisar. Incluso alcancé a grabar un poquito de lo que veía mientras revisábamos, y esa grabación quedó como evidencia. Esto encontré, y es una buena noticia:
- Tu radio ya trae el control multimedia: el que muestra la canción y la pausa en la pantalla bloqueada y en el panel del teléfono. Por eso en mi Android y en el iPhone sí apareció.
- Ya se puede instalar como app en el teléfono, con su botón «Instalar App» en Android y la guía de «Agregar a inicio» en iPhone.
- Ya trae lo necesario para funcionar como app instalable, no es solo una página suelta.

O sea, las piezas importantes ya están. El problema probablemente no es que le falte algo a tu radio, sino cómo se está escuchando.

## Por qué pasa esto
Si la radio se escucha desde una pestaña del navegador o desde la vista previa de AI Studio, el teléfono la trata como una página más y la puede cortar para ahorrar batería, sobre todo tu Xiaomi, que es estricto con eso. Y cuando abres YouTube, YouTube pide el audio para él y la radio se detiene, igual que nos pasó en los dos teléfonos donde probé.

La prueba que te propongo, Jano: abre tu radio desde su dirección publicada, no desde la vista previa de AI Studio, instálala en tu Xiaomi con el botón «Instalar App», y en los ajustes del teléfono déjale la batería sin restricciones. Después revisa si te aparece el control con la canción en la pantalla bloqueada. Si instalada así ya no se corta, el problema era la forma de escucharla, no tu radio.

## Mis recomendaciones
1. **Si quieres que suene como Spotify**, lo ideal es una app de verdad, o envolver tu web con una herramienta como Capacitor o Cordova que le dé permiso de sonar en segundo plano.
2. **Mientras tanto, mejora la web:** que el control con la canción y la pausa aparezca siempre, y que la radio vuelva a sonar sola cuando termina la interrupción, por ejemplo al cerrar el video de YouTube.
3. **Avisa al usuario:** si el teléfono pausa la radio, muestra un mensaje claro en la página para que la persona sepa qué pasó.
4. **Prueba en varios teléfonos antes de prometer** que suena en segundo plano, porque cada marca se comporta distinto. Tu Xiaomi es justo el caso que hay que probar.
5. **Para publicar:** se puede ofrecer como app instalable desde tu web. Si quieres volver a Play Store, primero hay que revisar por qué rechazaron tu app anterior, para no repetir el problema.

## Lo que todavía no probé
Para ser honesta contigo, esto aún no lo probé y queda pendiente:
- En tu Xiaomi: yo no tengo ese teléfono, así que lo que te pasa a ti no lo pude reproducir en el mío. ¿Me ayudas grabando tu pantalla? Así veo exactamente cómo te pasa a ti:
  1. Abre tu radio y déjala sonando.
  2. Sal de la app y bloquea la pantalla unos minutos.
  3. Abre un video de YouTube, Facebook o TikTok.
  4. Vuelve a la radio y muestra si sigue sonando o se cortó, y si aparece el control con la canción.
  Con esa grabación documentamos tu caso igual que los míos, con evidencia.
- Con videos de Facebook y TikTok: probé con YouTube y ahí sí se corta. Falta confirmar Facebook y TikTok.
- Con la pantalla apagada por varios minutos seguidos: en mi teléfono siguió sonando al bloquearla, pero no la dejé media hora para ver si se apaga sola como te pasa a ti.
- Cuando entra una llamada o se corta el internet: todavía no lo probé.

## Tu app anterior y Play Store
Me contaste que tu app anterior, la de AppCreator24, sí sonaba de fondo, y que Play Store la rechazó. Eso calza con lo que observé: esa app era una app de verdad, con permiso de sonar en segundo plano, y por eso funcionaba. Como tu web ya está inaugurada y quieres renovar la app el próximo año, mi recomendación es que esa renovación sea una app con ese permiso desde el inicio, y revisar antes el motivo del rechazo de Play Store para que no te pase de nuevo.

## Una duda frecuente: ¿esto es un APK?
No. Lo que probé es tu radio como página web, la que hiciste en AI Studio. Un APK es el archivo instalable de una app de Android. Si envuelves la página web en un APK sin darle el permiso especial de sonar en segundo plano, pasa lo mismo que en la web: el teléfono la puede cortar. Por eso la recomendación no es solo «hacer un APK», sino hacer la app con ese permiso, como lo hace Spotify.

## Una pregunta para ti, Jano
Cuando hiciste el APK, ¿le diste el permiso especial de sonar en segundo plano, o solo envolviste la página web? Eso nos ayuda a saber si el problema es el permiso que falta o si el teléfono lo está cortando igual aunque lo tenga.

## Evidencia
Tengo capturas y videos de cada prueba guardados en una carpeta de Drive. Te la comparto para que veas con tus propios ojos lo que pasó en cada teléfono.

Gracias por confiarme tu radio, Jano. Quedo atenta a lo que quieras que probemos después.

Lidia Pamela Rodríguez Vigueras
QA Engineer — PamSTEM
