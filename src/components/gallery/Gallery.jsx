import { useRef, useState } from 'react'
import { media } from './media'
import './gallery.css'

function Print({entry,lang}) {
  return <img src={entry.path}
    alt={entry.alt[lang]} loading="lazy" decoding="async"/>
}

export default function Gallery({project,lang}) {
  const items = media.filter(item=>item.projectId===project.id).sort((a,b)=>a.order-b.order)
  const [index,select] = useState(0)
  const viewer = useRef(null)
  const trigger = useRef(null)
  if (!items.length) return null
  const current = items[index]
  const es = lang==='es'
  const step = delta=>select(n=>(n+delta+items.length)%items.length)
  function open(event,n) {
    trigger.current=event.currentTarget
    select(n)
    viewer.current.showModal()
  }
  return <div className="gallery" role="group" aria-label={(es?'Galería de ':'Gallery for ')+project.name}>
    {items.map((entry,n)=><button className="print" key={entry.order} aria-haspopup="dialog"
      aria-label={(es?'Ampliar ':'Enlarge ')+entry.description[lang]+' · '+project.name}
      onClick={event=>open(event,n)}>
      <Print entry={entry} lang={lang}/>
    </button>)}
    <dialog ref={viewer} aria-label={project.name} onClose={()=>trigger.current?.focus({preventScroll:true})}
      onKeyDown={event=>{
        if (items.length<2 || !['ArrowLeft','ArrowRight'].includes(event.key)) return
        event.preventDefault()
        step(event.key==='ArrowLeft'?-1:1)
      }}>
      <div className="viewer-bar">
        <b>{project.name}</b>
        <button onClick={()=>viewer.current.close()}>{es?'Cerrar':'Close'} ×</button>
      </div>
      <div className="enlargement" key={index}>
        <Print entry={current} lang={lang}/>
      </div>
      <div className="viewer-bar">
        {items.length>1 && <button aria-label={es?'Imagen anterior':'Previous image'} onClick={()=>step(-1)}>←</button>}
        <span aria-live="polite" aria-atomic="true">{current.description[lang]} · {index+1}/{items.length}</span>
        {items.length>1 && <button aria-label={es?'Imagen siguiente':'Next image'} onClick={()=>step(1)}>→</button>}
      </div>
    </dialog>
  </div>
}
