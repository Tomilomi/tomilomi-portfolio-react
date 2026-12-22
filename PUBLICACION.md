# P.4.4.1 · Publicación y pruebas

La edición pública de https://tomilomi.github.io/ usa la paleta 7 con el fondo original y Sakana Widget 2.7.0 desde jsDelivr, los grabados de P.4.1, la copa y los materiales del portfolio. Ver [créditos](public/credits.txt). Conserva los enlaces a proyectos y los dos PDF originales. Las familias tipográficas se resuelven con las fuentes disponibles en cada equipo.

## Medios privados

Las cinco capturas originales permanecen en el laboratorio. La publicación de las galerías sigue pendiente de revisar los avatares de Chat Collab, los datos de prueba y el meme de Daily Cats.

La copia privada incluye Sakana Widget 2.7.0 con su licencia MIT, sin CDN. Para probarla en otro equipo propio, copiar por un medio privado la carpeta preparada completa, abrir una terminal dentro y ejecutar `python3 -m http.server 5183 --bind 127.0.0.1`. Acceder a http://127.0.0.1:5183/ y detener con Ctrl+C. No subir esa carpeta a Pages ni al repositorio.

## Prueba manual breve

1. Anotar sistema, navegador, zoom, escala y ancho de ventana. Comparar la misma edición. Revisar tipografías, recortes, texturas y columnas. Comprobar que no haya desplazamiento horizontal.
2. Cambiar idioma y tema. Revisar animaciones, legibilidad del fondo y posición al desplazarse. Descargar cada CV y abrirlo.
3. Comprobar la fotografía y su fundido. En privado, abrir las dos galerías y recorrer las cinco capturas. Cerrar con Escape. Con más de 1280 px CSS y movimiento permitido, arrastrar y soltar la mascota. Verificar palito y oscilación. Achicar y volver a ampliar.
4. Si falla, abrir F12, Consola y Red, recargar y copiar el primer error con archivo y línea, URL y estado de la solicitud fallida. Evitar cookies, credenciales y cabeceras privadas. En Firefox, consultar Gráficos en `about:support` si el lienzo aparece vacío. Registrar en consola lo siguiente.

```js
console.log({
  ancho: innerWidth,
  escala: devicePixelRatio,
  reducido: matchMedia('(prefers-reduced-motion: reduce)').matches,
  dependencia: typeof window.SakanaWidget,
  mascota: !!document.querySelector('.sakana-widget-img')
})
```

## Flujo y recuperación

Ejecutar `npm run lint` y `npm run build`. Comparar los PDF de dist con public y revisar el inventario antes de integrar. El flujo [deploy.yml](.github/workflows/deploy.yml) se activa al actualizar main y reemplaza el contenido de Tomilomi/tomilomi.github.io. Comprobar Actions, Pages y los recursos servidos en la raíz. No usar el script heredado de publicación a otra rama.

Para revertir, abrir una rama desde main y revertir el commit de migración con git revert (usar -m 1 para un merge). Comparar con el respaldo local portfolio-pre-p4, validar e integrar por el flujo habitual. El destino previo era 39b3e3c9902067a4fcee5b33cdb1ace226aa9805. Si falla Actions, recuperar ese árbol en un commit nuevo del destino, respetando cambios posteriores y revisando permisos de los medios históricos antes de republicar.

## Integración del fondo y la mascota

| Original | Procedencia | Estado |
| --- | --- | --- |
| `wallhaven-76pp9e.jpg` | [Wallhaven 76pp9e](https://wallhaven.cc/w/76pp9e), JPEG seleccionado en el laboratorio | Licencia no verificada. Falta acreditar la redistribución pública. |
| `mascota.webp` | [Imagen de Rilakkuma y Kiiroitori](https://i.pinimg.com/736x/bf/71/df/bf71dfbc1f0fea3472bd2618ed402316.jpg), versión transparente conservada en el laboratorio | Licencia no verificada. Falta acreditar el uso público de la imagen adaptada y de los personajes. |

Las fuentes identifican la procedencia. Ninguna de estas imágenes se declara de dominio público. La licencia MIT de Sakana Widget cubre el código del widget y no acredita derechos sobre esta ilustración.

El responsable del portfolio decidió publicar ambos originales con las licencias sin verificar. Los archivos se conservan en `src/media/`. El catálogo de `src/data/art.js` admite ambos por separado. Vite emite los archivos presentes bajo `/assets/` al ejecutar `npm run build`. La clave `paper-7.webp` mantiene la paleta y las preferencias guardadas. El JPEG conserva su formato. Sin la imagen de mascota, el hook retorna antes de solicitar Sakana. El build habitual no consulta el laboratorio.

La comprobación privada usa una copia aislada de las fuentes. Ejecutar `node ../portfolio-lab/p43/preparar.mjs` desde React y servir únicamente en loopback el directorio que imprime. No copiar esa salida a dist ni subirla a GitHub.
