import {useRef,useState} from 'react'
import {profiles} from '../../data/seo'
import {downloads} from '../../data/downloads'
import {EmailIcon,LinkedInIcon,GitHubIcon} from '../ui/Icons'

// Ofuscación reversible para evitar coincidencias literales en el HTML y el bundle.
function revealAddress() {
  return String.fromCharCode(...[109, 111, 99, 46, 108, 105, 97, 109, 103, 64, 112, 97, 101, 104, 99, 101, 110, 101, 121, 111, 103, 109, 115, 97, 109, 111, 116].reverse())
}

function focusAddress(link) {
  link?.focus({preventScroll:true})
}

function Email({t}) {
  const [address,setAddress] = useState('')
  const [status,setStatus] = useState('')
  const text = useRef(null)

  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setStatus('emailCopied')
    } catch {
      const node = text.current
      if (!node) return
      focusAddress(node.closest("a"))
      window.getSelection()?.selectAllChildren(node)
      setStatus('emailManual')
    }
  }

  return <div className="email-row" onBlur={()=>setStatus('')}>
    {!address ? (
      <button type="button" className="email-reveal" onClick={()=>setAddress(revealAddress())}>
        <EmailIcon/>{t.showEmail}
      </button>
    ) : <>
      <a ref={focusAddress} href={'mailto:'+address} aria-label={t.writeEmail+' '+address}>
        <span ref={text}>{address}</span>
      </a>
      <button type="button" className="email-copy" onClick={copy}
        aria-label={t.copyEmail} title={t.copyEmail}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="8" y="8" width="12" height="13" rx="2"/>
          <path d="M15 5V3H3v13h2"/>
        </svg>
      </button>
    </>}
    <span role="status">{status && t[status]}</span>
  </div>
}

export default function Contacts({t,lang,stamp}) {
  const [press,mark] = useState(0)
  return <section id="contact" tabIndex={-1}>
    <h2>{t.contact}</h2>
    <Email t={t}/>
    <a href={profiles.linkedin}><LinkedInIcon/>LinkedIn · tomas-aparicio</a>
    <a href={profiles.github}><GitHubIcon/>GitHub · Tomilomi</a>
    <a className="pdf" href={downloads[lang]} download onClick={stamp ? ()=>mark(n=>n+1) : undefined}>
      <span aria-hidden="true">↓</span> {t.downloadBtn}
      {stamp && press>0 && <span key={press} className="cv-print" aria-hidden="true"
        data-label={lang==='es'?'CV · DESCARGA':'CV · DOWNLOAD'} onAnimationEnd={()=>mark(0)}/>}
    </a>
  </section>
}
