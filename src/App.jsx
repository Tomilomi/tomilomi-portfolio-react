import './styles/global.css'
import {translations} from './data/translations'
import profile from './data/profile.json'
import {asset,papers,initialPaper,mascot} from './data/art'
import usePreference from './hooks/usePreference'
import useLang from './hooks/useLang'
import {useMotion} from './hooks/useMotion'
import {useSakana} from './hooks/useSakana'
import Controls from './components/Controls'
import Wallpaper from './components/Wallpaper'
import Opening from './components/Opening'
import Professional from './components/sections/Professional'
import Education from './components/sections/Education'
import Toolset from './components/sections/Toolset'
import Languages from './components/sections/Languages'
import Projects from './components/sections/Projects'
import Dictionary from './components/Dictionary'

export default function App(){
  const [lang,setLanguage]=usePreference('lang','en',['en','es'])
  const [theme,setTheme]=usePreference('theme','light',['light','dark'])
  const [file,setFile]=usePreference('wallpaper',initialPaper.file,papers.map(p=>p.file))
  const paper=papers.find(p=>p.file===file)??initialPaper
  const active=useMotion()
  const changeLanguage=useLang(lang,active,setLanguage)
  const t={...translations[lang],...profile[lang]}
  useSakana('sakana-root',mascot)

  return <>
    {mascot && <div id="sakana-root"/>}
    <div className={`theme${theme==='dark'?1:0} texture0 shadow1 spacing1`}
      data-type="Editorial Hybrid" data-diversity="medium"
      data-composition="Professional Collage" data-personal="true" data-refined="true"
      data-stock="Mixed Media" data-photos="Mixed Media" data-headings="Organic"
      data-distribution="Free Collage" data-organic="Harmonized Hybrid" data-pieces="3"
      data-harmony="true" data-polish="true" data-flat="true" data-torn="true"
      data-transition="2" data-density="4" data-trophy="0" data-recognition="cup"
      data-motion={active} data-interactive="true" data-art="true" data-emphasis="true"
      data-illustrated={!!paper.url} data-heraldry={!!asset('bear.svg')} data-oak={!!asset('oak.webp')}
      style={{'--ink':paper.ink,'--tint':paper.tint,'--photo':paper.url?'url("'+paper.url+'")':'none',
        '--bear-image':asset('bear.svg')&&'url("'+asset('bear.svg')+'")',
        '--oak-image':asset('oak.webp')&&'url("'+asset('oak.webp')+'")',
        '--arch-image':asset('arcade.webp')&&'url("'+asset('arcade.webp')+'")'}}>
      {active.includes('H') && paper.url && <Wallpaper file={paper.url}/>}
      <Controls {...{lang,t,theme,setTheme,file,setFile}}/>
      <main id="portfolio" data-notes="3">
        <Opening t={t} lang={lang} setLanguage={changeLanguage} active={active} file={paper.url}/>
        <div className="spread" data-sheets="true">
          <Professional t={t}/>
          <Education t={t}/>
          <Languages t={t}/>
          <Toolset t={t}/>
          <Projects t={t} lang={lang}/>
        </div>
        <Dictionary lang={lang}/>
      </main>
    </div>
  </>
}
