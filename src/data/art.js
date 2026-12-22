import palette from './papers.json'

// El servidor de evaluación aporta imágenes solo en desarrollo y en loopback.
const local=import.meta.env.DEV && import.meta.env.VITE_LOCAL_ART==='1' &&
  ['127.0.0.1','localhost'].includes(location.hostname)
const approved=import.meta.glob([
  '../media/bear.svg',
  '../media/{arcade,oak}.png',
],{eager:true,query:'?url',import:'default'})
export const asset=name=>approved['../media/'+name] ?? (local ? '/media/'+name : undefined)
const sunset=palette.find(p=>p.file==='paper-7.webp')
export const initialPaper={...sunset,url:asset(sunset.file)}
export const papers=initialPaper.url?[initialPaper]:[]
export const mascot=asset('pet.webp')
