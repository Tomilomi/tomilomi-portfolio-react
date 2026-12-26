import {papers} from '../data/art'
import styles from './Controls.module.css'

export default function Controls({lang,t,theme,setTheme,file,setFile}){
  const es=lang==='es'
  function toggleTheme(){
    const next=theme==='dark'?'light':'dark'
    document.documentElement.dataset.theme=next
    setTheme(next)
  }
  return <nav className={styles.controls} aria-label={t.nav}>
    {['work','skills','projects','contact'].map(id=>
      <a className={styles.skip} key={id} href={'#'+id}>{t[id]}</a>)}
    <button onClick={toggleTheme}>
      <span className={styles.dark}>{t.darkBtn}</span>
      <span className={styles.light}>{t.lightBtn}</span>
    </button>
    {papers.length>1 && <label>{es?'Fondo':'Wallpaper'}
      <select value={file} onChange={e=>setFile(e.target.value)}>
        {papers.map((p,i)=><option key={p.file} value={p.file}>{i+1}</option>)}
      </select>
    </label>}
  </nav>
}
