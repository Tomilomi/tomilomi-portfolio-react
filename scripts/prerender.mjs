import {build} from 'vite'
import react from '@vitejs/plugin-react'
import {mkdir,mkdtemp,readFile,writeFile,rm} from 'node:fs/promises'
import {resolve,join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {origin,paths} from '../src/data/seo.js'

// Usar el mismo procesamiento de JSX, módulos CSS y recursos en ambos builds.
// El módulo de servidor se genera fuera de dist y nunca se publica.
export async function prerender(outDir,mode) {
  const temp=await mkdtemp(resolve('node_modules/.portfolio-'))
  try {
    await build({
      mode,configFile:false,publicDir:false,plugins:[react()],logLevel:'warn',
      build:{ssr:'scripts/render.jsx',outDir:temp,emptyOutDir:false},
    })
    const {render}=await import(pathToFileURL(join(temp,'render.js')))
    const template=await readFile(join(outDir,'index.html'),'utf8')
    const urls=[]
    for(const [lang,path] of Object.entries(paths)) {
      const {head,body}=render(lang)
      const folder=join(outDir,path)
      await mkdir(folder,{recursive:true})
      const html=template.replace('<html lang="en">','<html lang="'+lang+'">')
        .replace(/<!--meta-->[\s\S]*?<!--end-meta-->/,()=>head)
        .replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>')
      if(!html.includes(head)||!html.includes(body))throw Error('Plantilla de prerenderizado incompleta')
      await writeFile(join(folder,'index.html'),html)
      urls.push('<url><loc>'+origin+path+'</loc></url>')
    }
    await writeFile(join(outDir,'sitemap.xml'),
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>\n')
  } finally {
    await rm(temp,{recursive:true,force:true})
  }
}
