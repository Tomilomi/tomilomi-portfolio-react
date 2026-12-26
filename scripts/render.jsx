import {renderToString,renderToStaticMarkup} from 'react-dom/server'
import App from '../src/App'
import {metadata,origin,paths} from '../src/data/seo'

export function render(lang) {
  const {title,description,url,og}=metadata(lang)
  const head=renderToStaticMarkup(<>
    <title>{title}</title>
    <meta name="description" content={description}/>
    <meta name="robots" content="index,follow"/>
    <link rel="canonical" href={url}/>
    {Object.entries({...paths,'x-default':paths.en}).map(([code,path])=>
      <link key={code} rel="alternate" hrefLang={code} href={origin+path}/>)}
    {Object.entries(og).map(([key,value])=>
      <meta key={key} property={'og:'+key} content={value}/>)}
  </>)
  return {head,body:renderToString(<App initialLang={lang}/>)}
}
