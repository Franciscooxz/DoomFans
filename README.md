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

Cloudflare Workers Builds publica los archivos estáticos mediante wrangler.jsonc. Configuración del panel: rama main, directorio raíz /, build command vacío y deploy command npx wrangler deploy. La conexión de GitHub debe estar activa. .assetsignore excluye configuración, documentación y archivos locales de la publicación.

Los derechos de las imágenes corresponden a sus respectivos titulares; esta importación no establece una licencia nueva.


## Responsive y accesibilidad

`responsive.css` se carga al final en las dos portadas, las diez guías y la página 404.
Sus reglas parten de móvil y amplían el diseño con breakpoints de 30, 48, 64 y 90 rem.

- Móvil: botones apilados, reparto en dos columnas, teorías en una columna, menú desplegable y fichas con scroll interno.
- Tablet (48 rem): reparto en tres columnas, teorías en dos y pestañas en cuatro; las secciones largas siguen apiladas.
- Portátil (64 rem): navegación directa visible, reparto en cuatro columnas y explicaciones con dos columnas.
- Escritorio grande (90 rem): ancho máximo de contenido, teorías en tres columnas y espaciado fluido.

La portada utiliza flujo normal para evitar solapamientos cuando crece el texto.
Los controles principales tienen un área mínima de 2,75 rem; los campos de búsqueda usan 1 rem.
`responsive.js` calcula la altura real de la cabecera para los enlaces internos,
mantiene el foco dentro del menú abierto y lleva el foco al destino de los enlaces.
Las guías incluyen un enlace para saltar al contenido. Se respeta la preferencia de movimiento reducido.
El carrusel conserva desplazamiento horizontal intencional dentro de su contenedor.

Validación manual: portadas entre 360 y 1920 px, tablet, portátil, orientación horizontal,
búsqueda de reparto, ficha modal, teclado (Tab/Shift+Tab/Escape), cambio ES/EN y diez guías a 360 px.
Sin desbordamiento horizontal de página detectado en las dimensiones verificadas.
No equivale a una auditoría WCAG completa ni a pruebas en dispositivos físicos.
