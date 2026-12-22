import {useState} from 'react'
import {downloads} from '../../data/downloads'
import {EmailIcon,LinkedInIcon,GitHubIcon} from '../ui/Icons'

export default function Contacts({t,lang,stamp}) {
  const [press,mark] = useState(0)
  return <section id="contact">
    <h2>{t.contact}</h2>
    <a href="mailto:tomasmgoyenecheap@gmail.com"><EmailIcon/>tomasmgoyenecheap@gmail.com</a>
    <a href="https://www.linkedin.com/in/tomas-aparicio/"><LinkedInIcon/>LinkedIn · tomas-aparicio</a>
    <a href="https://github.com/Tomilomi"><GitHubIcon/>GitHub · Tomilomi</a>
    <a className="pdf" href={downloads[lang]} download onClick={stamp ? ()=>mark(n=>n+1) : undefined}>
      <span aria-hidden="true">↓</span> {t.downloadBtn}
      {stamp && press>0 && <span key={press} className="cv-print" aria-hidden="true"
        data-label={lang==='es'?'CV · DESCARGA':'CV · DOWNLOAD'} onAnimationEnd={()=>mark(0)}/>}
    </a>
  </section>
}
