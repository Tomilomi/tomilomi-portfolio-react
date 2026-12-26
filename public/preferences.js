// Antes de pintar, respetar la edición española guardada y el tema.
// Una visita explícita a /es/ siempre conserva esa edición.
try {
  if (location.pathname === '/' && localStorage.getItem('lang') === 'es') {
    location.replace('/es/' + location.search + location.hash)
  }
  if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.dataset.theme = 'dark'
  }
} catch {
  // El almacenamiento puede estar deshabilitado.
}
