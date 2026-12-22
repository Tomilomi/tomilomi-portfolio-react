import Cutouts from '../ui/Cutouts'

export default function Toolset({t}){
  return <section id="tools"><h2>{t.toolset}</h2>
      {Object.entries(t.tools).map(([title,items])=><div key={title}>
        <h3>{title}</h3>
        <Cutouts variant="tools" items={items}/>
      </div>)}
    </section>
}
