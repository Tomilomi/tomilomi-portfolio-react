import {asset} from '../../data/art'

export default function Stamp({motif}){
  return asset(motif==='arch'?'arcade.webp':'bear.svg')?
    <i className="postage" data-print={motif} aria-hidden="true"/>:null
}
