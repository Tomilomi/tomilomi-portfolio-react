# P.4.3 · Publicación y pruebas

La edición pública de https://tomilomi.github.io/ usa la paleta 7 sin fotografía, los grabados de P.4.1, la copa y los materiales del portfolio. Ver [créditos](public/credits.txt). Conserva los enlaces a proyectos y los dos PDF originales. Las familias tipográficas se resuelven con las fuentes disponibles en cada equipo.

## Medios privados

Quedan fuera del repositorio y del despliegue el fondo de Wallhaven, la mascota y cinco capturas originales. Falta acreditar la redistribución del fondo, de los personajes, de los avatares de Chat Collab y del meme de Daily Cats. Antes de autorizar capturas, confirmar también que los nombres y mensajes de prueba sean publicables. No hay sustituciones. La edición pública omite el widget y las galerías.

La copia privada incluye Sakana Widget 2.7.0 con su licencia MIT, sin CDN. Para probarla en otro equipo propio, copiar por un medio privado la carpeta preparada completa, abrir una terminal dentro y ejecutar `python3 -m http.server 5183 --bind 127.0.0.1`. Acceder a http://127.0.0.1:5183/ y detener con Ctrl+C. No subir esa carpeta a Pages ni al repositorio.

## Prueba manual breve

1. Anotar sistema, navegador, zoom, escala y ancho de ventana. Comparar la misma edición. Revisar tipografías, recortes, texturas y columnas. Comprobar que no haya desplazamiento horizontal.
2. Cambiar idioma y tema. Revisar animaciones, legibilidad del fondo y posición al desplazarse. Descargar cada CV y abrirlo.
3. En privado, comprobar la fotografía y su fundido, abrir las dos galerías y recorrer las cinco capturas. Cerrar con Escape. Con más de 1280 px CSS y movimiento permitido, arrastrar y soltar la mascota. Verificar palito y oscilación. Achicar y volver a ampliar.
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
