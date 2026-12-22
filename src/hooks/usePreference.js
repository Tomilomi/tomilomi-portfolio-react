import {useState} from 'react'

export default function usePreference(key,initial,options){
  const [value,set]=useState(()=>{
    try {
      const saved=localStorage.getItem(key)
      if(options.includes(saved))return saved
    } catch { /* Sin almacenamiento se conserva el estado de la pestaña. */ }
    return initial
  })
  return [value,next=>{
    set(next)
    try { localStorage.setItem(key,next) } catch { /* Preferencia temporal. */ }
  }]
}
