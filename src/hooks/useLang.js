import {useLayoutEffect, useRef} from 'react'

// Mantener una sola copia accesible y anclar la línea visible antes del cambio.
export default function useLang(lang, motion, setLanguage) {
  const effect=motion.includes('J')
  const animation=useRef(null)
  const pending=useRef(null)
  useLayoutEffect(()=>{
    document.documentElement.lang=lang
    const page=document.querySelector('#root main')
    document.title=lang==='es'?'Tomás Aparicio | Ingeniería en Sistemas':'Tomás Aparicio | Systems Engineering'
    if(pending.current){
      const {anchor,top}=pending.current
      pending.current=null
      if(anchor?.isConnected && scrollY>0 && top<innerHeight)
        window.scrollBy({top:anchor.getBoundingClientRect().top-top,behavior:'instant'})
      if(effect){
        animation.current=page.animate([{opacity:.15,translate:'0 3px'},{opacity:1,translate:'0 0'}],{duration:150,easing:'ease-out'})
      }
    }
    return ()=>animation.current?.cancel()
  },[lang,effect])

  return language=>{
    animation.current?.cancel()
    if((language?'en':'es')===lang)return
    const page=document.querySelector('#root main')
    const swap=()=>{
      const anchor=[...page.querySelectorAll('h1,h2,h3,p,li,summary,dd')]
        .find(node=>node.getBoundingClientRect().bottom>0)
      pending.current={anchor,top:anchor?.getBoundingClientRect().top}
      setLanguage(language?'en':'es')
    }
    if(effect){
      animation.current=page.animate([{opacity:1},{opacity:.15,translate:'0 -3px'}],{duration:90,easing:'ease-in'})
      animation.current.onfinish=swap
    }else swap()
  }
}
