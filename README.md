# Tomás Aparicio · Ingeniería en Sistemas

[Portafolio bilingüe](https://tomilomi.github.io) desarrollado con React, Vite, CSS y CSS Modules. Con las dependencias del proyecto instaladas, usar `npm run dev`. La [guía de publicación](PUBLICACION.md) describe los medios disponibles y los pasos de revisión.

## Composición

La edición Professional Collage y Editorial Hybrid se configura en `src/styles/edition.css` y `src/styles/typography.css`. La apertura, el pliego y el cierre se componen en `src/App.jsx`. Los componentes de secciones reutilizan los datos bilingües de `src/data`. El tema, el idioma y el fondo elegido se conservan localmente. El diccionario selecciona una entrada por carga del documento. Las vistas públicas usan únicamente los medios incorporados de forma explícita.

## Actualización profesional bilingüe

El sitio prioriza la experiencia en consultoría y diseño de soluciones. Los casos personales ilustran moderación, separación de responsabilidades e integración cliente-servidor.

Para una futura conexión con CV Manager, componer resume-general en ambos idiomas en un entorno local. Proyectar solo los campos revisados de src/data/profile.json, conservando la distinción entre formación y práctica. Revisar por separado las traducciones de interfaz y los repositorios públicos. No copiar inventarios, credenciales ni directorios de salida completos.

Generar los dos PDF desde el modelo filtrado con nombre, titular, perfil, correo profesional, LinkedIn y GitHub. Comprobar A4, texto, enlaces y ATS contra ese mismo modelo. Mantener la ruta histórica en español y el sufijo _en para inglés. Verificar con npm ci, npm run lint y npm run build. El flujo de main publica dist en Tomilomi/tomilomi.github.io.
