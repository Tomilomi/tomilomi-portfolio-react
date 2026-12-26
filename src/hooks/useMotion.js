import { useEffect, useSyncExternalStore } from 'react'

const reduced = globalThis.window?.matchMedia('(prefers-reduced-motion: reduce)')
function subscribe(notify) {
  reduced.addEventListener('change',notify)
  return () => reduced.removeEventListener('change',notify)
}


export function useMotion(){
  const limited = useSyncExternalStore(subscribe,()=>reduced.matches,()=>false)
  const active = limited ? '' : 'ABCDEGIFHJKLM'
  const reveal = !limited
  useEffect(()=>{
    if (!reveal || !window.IntersectionObserver) return
    // Mantener estáticos los papeles de cada sección durante la entrada.
    const targets = document.querySelectorAll('main .leaf,main figure,#contact,.spread > :is(#work,#skills,#projects) > h2')
    const observer = new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        entry.target.classList.add('arrive')
      }
    })
    // El estado inicial siempre es legible, incluso sin observador.
    const frame = requestAnimationFrame(()=>targets.forEach(node=>observer.observe(node)))
    return ()=>{
      cancelAnimationFrame(frame)
      observer.disconnect()
      targets.forEach(node=>node.classList.remove('arrive'))
    }
  },[reveal])
  return active
}
