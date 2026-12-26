import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'

const root = document.getElementById('root')
const initialLang = location.pathname === '/es/' ? 'es' : document.documentElement.lang
const app = <StrictMode><App initialLang={initialLang}/></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
