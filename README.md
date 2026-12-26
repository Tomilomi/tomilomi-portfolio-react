# Tomás Aparicio · Ingeniería en Sistemas

[Portafolio bilingüe](https://tomilomi.github.io) desarrollado con React, Vite, CSS y CSS Modules. Con las dependencias del proyecto instaladas, usar `npm run dev`. La [guía de publicación](PUBLICACION.md) describe los medios disponibles y los pasos de revisión.

## Composición

La edición Professional Collage y Editorial Hybrid se configura en `src/styles/edition.css` y `src/styles/typography.css`. La apertura, el pliego y el cierre se componen en `src/App.jsx`. Los componentes de secciones reutilizan los datos bilingües de `src/data`. El tema, el idioma y el fondo elegido se conservan localmente. El diccionario selecciona una entrada por carga del documento. Las vistas públicas usan únicamente los medios incorporados de forma explícita.

## Actualización profesional bilingüe

El sitio prioriza la experiencia en consultoría y diseño de soluciones. Los casos personales ilustran moderación, separación de responsabilidades e integración cliente-servidor.

CV Manager genera localmente los datos ES y EN de src/data/profile.json, los resúmenes de src/data/projectSummaries.json por ID de galería y los dos PDF de public. Conservar las rutas de downloads.js. Mantener en React los textos de interfaz, las etiquetas, los enlaces y las galerías. Evitar editar a mano los recursos generados.

Desde CV Manager ejecutar `./cv export portfolio` y `./cv sync portfolio --dry-run`. Revisar los textos y PDF antes de confirmar `./cv sync portfolio`. Comprobar con `./cv status portfolio`. Ante conflictos revisar las diferencias locales antes de continuar. No incorporar inventarios, configuraciones ni historiales externos.

Ejecutar `npm run lint` y `npm run build`. Revisar / y /es/ con ambos temas, contacto ofuscado, descargas, canonical, hreflang, Open Graph y JSON-LD. La afiliación y las competencias proceden del perfil. Verificar manualmente la vigencia de los títulos, las descripciones y las tarjetas sociales estáticas. Publicar por PR mediante el workflow de main y comparar Pages con dist. Si falla, revertir mediante PR.
