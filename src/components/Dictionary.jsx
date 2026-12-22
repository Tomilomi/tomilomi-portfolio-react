import entries from '../data/lexicon.json'

const entry=entries[Math.floor(Math.random()*entries.length)]

export default function Dictionary({lang}) {
  return <dl className="lexical" lang={lang} style={{'--word-scale':1}}>
    <dt>
      <dfn lang={entry.language}>{entry.word}</dfn>
      <em>{entry.category[lang]}</em>
    </dt>
    <dd>{entry.definition[lang]}</dd>
  </dl>
}
