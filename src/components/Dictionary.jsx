import useHydrated from '../hooks/useHydrated'
import entries from '../data/lexicon.json'

const randomEntry=entries[Math.floor(Math.random()*entries.length)]

export default function Dictionary({lang}) {
  const entry=useHydrated() ? randomEntry : entries[0]
  return <dl className="lexical" lang={lang}>
    <dt>
      <dfn lang={entry.language}>{entry.word}</dfn>
      <em>{entry.category[lang]}</em>
    </dt>
    <dd>{entry.definition[lang]}</dd>
  </dl>
}
