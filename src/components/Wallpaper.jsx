import {useState,useEffect} from 'react'

export default function Wallpaper({file}) {
  const [layers,setLayers] = useState({current:file})
  useEffect(()=>{
    let cancelled = false
    const image = new Image()
    image.src = file
    function show() {
      if (!cancelled) setLayers(old=>old.current===file ? old : {current:file,previous:old.current})
    }
    image.decode().then(show,()=>{ if (image.naturalWidth) show() })
    return ()=>{cancelled=true}
  },[file])
  return <div className="wallpaper" aria-hidden="true">
    {layers.previous && <img src={layers.previous} alt=""/>}
    <img key={layers.current} src={layers.current} alt=""
      className={layers.previous ? 'incoming' : ''}
      onAnimationEnd={()=>setLayers(old=>({current:old.current}))}/>
  </div>
}
