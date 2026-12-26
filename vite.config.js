import {prerender} from './scripts/prerender.mjs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Solo en el build. El servidor de desarrollo necesita HMR y estilos inyectados.
function browserPolicies() {
  let mode
  return {
    name: 'browser-policies',
    apply: 'build',
    configResolved(config) {
      mode = config.mode
    },
    writeBundle(options) {
      return prerender(options.dir, mode)
    },
    transformIndexHtml() {
      const policy = [
        "default-src 'none'",
        "script-src 'self'",
        "style-src 'self'",
        "img-src 'self' data:",
        "font-src 'none'",
        "connect-src 'none'",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'none'",
        "frame-src 'none'",
        "worker-src 'none'",
      ].join('; ')
      return [
        { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: policy }, injectTo: 'head-prepend' },
        { tag: 'meta', attrs: { name: 'referrer', content: 'no-referrer' }, injectTo: 'head-prepend' },
      ]
    },
  }
}

export default defineConfig({
  base: "/",
  plugins: [react(), browserPolicies()],
});
