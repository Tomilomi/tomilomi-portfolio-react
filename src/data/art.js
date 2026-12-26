import palette from './papers.json'

// El laboratorio sirve también las galerías privadas, solo en loopback.
const local=(import.meta.env.DEV || import.meta.env.MODE==='laboratorio') &&
  import.meta.env.VITE_LOCAL_ART==='1' &&
  (import.meta.env.SSR || ['127.0.0.1','localhost'].includes(location.hostname))

const media=import.meta.glob([
  '../media/bear.svg',
  '../media/{arcade,oak}.webp',
  '../media/{wallhaven-76pp9e.jpg,mascota.webp}',
],{eager:true,query:'?url',import:'default'})

export const asset=(name,localName=name)=>media['../media/'+name] ?? (local ? '/media/'+localName : undefined)

// Conservar la clave de la paleta y de las preferencias aunque el original sea JPEG.
const sunset=palette.find(p=>p.file==='paper-7.webp')
export const initialPaper={...sunset,url:asset('wallhaven-76pp9e.jpg',sunset.file)}
export const papers=initialPaper.url?[initialPaper]:[]
export const mascot=asset('mascota.webp','pet.webp')
