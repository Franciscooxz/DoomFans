# DoomFans

Web de fans sobre Avengers: Doomsday, en español e inglés.

Sitio publicado: https://doom-fans.doomfans.workers.dev/

## Desarrollo local

Sitio estático HTML, CSS y JavaScript, sin compilación ni dependencias npm.
Desde esta carpeta:

```sh
python -m http.server 8080
```

Abrir http://localhost:8080/ o http://localhost:8080/en/.

## Estructura

- index.html, styles.css: portada y estilos compartidos.
- app.js, data.js, motion.js: interacciones, contenido y animaciones.
- assets/: imágenes y recursos.
- en/: versión inglesa.
- reparto/, que-ver-antes/, multiverso/, teorias/, sobre-el-proyecto/: guías españolas.

## Publicación

El ZIP recibido contiene los archivos estáticos, pero no la configuración de la cuenta de Cloudflare ni un flujo de despliegue. Subir cambios a GitHub no garantiza que se actualice Cloudflare: se debe comprobar o configurar esa integración por separado.

Importación inicial conservada sin modificar el diseño ni el contenido. Los derechos de las imágenes corresponden a sus respectivos titulares; esta importación no establece una licencia nueva.
