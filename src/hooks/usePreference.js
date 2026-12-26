import {useState} from 'react'
import useHydrated from './useHydrated'

export default function usePreference(key,initial,options){
  const [value,set]=useState(()=>{
    if (key==='lang' && initial==='es') return initial
    try {
      const saved=localStorage.getItem(key)
      if(options.includes(saved))return saved
    } catch { /* Sin almacenamiento se conserva el estado de la pestaña. */ }
    return initial
  })
  const current = useHydrated() ? value : initial
  return [current,next=>{
    set(next)
    try { localStorage.setItem(key,next) } catch { /* Preferencia temporal. */ }
  }]
}
