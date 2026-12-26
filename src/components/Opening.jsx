import {useState} from 'react'
import useHydrated from '../hooks/useHydrated'
import {paths} from '../data/seo'
import Contacts from './sections/Contact'
import {asset} from '../data/art'

const terms = {
  es: /(Ingeniería en Sistemas de Información|consultoría tecnológica|diseño de soluciones|pensamiento sistémico|análisis cuantitativo)/g,
  en: /(Information Systems Engineering|technology consulting|solution design|systems thinking|quantitative analysis)/g
}

function ProfileText({text,lang}) {
  return text.split(terms[lang]).map((part,i) => {
    if (i % 2 === 0) return part
    const style = i === 1 ? 'degree' : i < 6 ? 'specialty' : 'method'
    return <span key={part} className={style}>{part}</span>
  })
}

function Language({lang,change}) {
  return <div className="edition" role="group" aria-label={lang==='es'?'Idioma':'Language'}>
    {['es','en'].map((code,i)=>
      <a key={code} href={paths[code]} hrefLang={code} lang={code} aria-label={i?'English':'Español'}
        aria-current={lang===code?'page':undefined} onClick={event=>{
          if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
          event.preventDefault()
          change(i)
        }}>{code.toUpperCase()}</a>
    )}
  </div>
}


export default function Opening({t,lang,setLanguage,active,file}){
  const ready=useHydrated()
  const [turn,turnBear]=useState(0)
  return <div className="opening">
      <div className="scraps" aria-hidden="true"><i/><i/></div>
      <div className="leaf">
        <header>
          <div className="signature">tomilomi
            <Language lang={lang} change={setLanguage}/>
          </div>
          <h1><span>Tomás</span> <em>Aparicio</em></h1>
          <div className="subtitle">{t.subtitle}</div>
        </header>
        <section id="about"><h2>{t.summary}</h2><p><ProfileText text={t.about} lang={lang}/></p></section>
        <svg className="flourish" viewBox="0 0 160 48" aria-hidden="true">
          <path d="M4 37Q86 4 50 16T35 35Q56 31 85 13Q58 41 99 23Q125 12 151 31L138 15M151 31L128 35"/>
        </svg>
        {asset("bear.svg") && <button className="bear-toggle"
          aria-label={lang==='es'?'Girar el oso heráldico':'Tilt the heraldic bear'}
          onClick={()=>turnBear(n=>n+1)} disabled={!ready||!active.includes('M')}>
          <i key={turn} className="bear" aria-hidden="true" data-turn={turn>0} onAnimationEnd={()=>turnBear(0)}/>
        </button>}
      </div>
      <div className="clippings">
        {file && <figure>
          <img src={file} fetchPriority="high" alt=""/>
          <svg viewBox="0 0 128 80" aria-hidden="true">
            <circle cx="42" cy="40" r="36"/><circle cx="42" cy="40" r="30"/>
            <path d="M42 15L46 36L67 40L46 44L42 65L38 44L17 40L38 36Z"/>
            {[28,38,48].map(y=><path key={y} d={`M70 ${y}q14 -8 28 0t28 0`}/>)}
          </svg>
        </figure>}
        <Contacts t={t} lang={lang} stamp={active.includes('L')}/>
      </div>
    </div>
}
