import summaries from '../../data/projectSummaries.json'
import {projects} from '../../data/projects'
import Gallery from '../gallery/Gallery'
import Cutouts from '../ui/Cutouts'

export default function Projects({t,lang}){
  return <section id="projects" tabIndex={-1}><h2>{t.projects}</h2>
      {projects.map(project=><article key={project.id}>
        <h3>{project.name}</h3><p>{summaries[lang][project.id]}</p>
        <Gallery project={project} lang={lang}/>
        <div className="links">{project.links.map(link=>
          <a key={link.url} href={link.url} aria-label={project.name+" · "+t[link.labelKey]}>{t[link.labelKey]} ↗</a>)}</div>
        <details><summary aria-label={t.toolset+" · "+project.name}>{t.toolset}</summary><div className="fold"><Cutouts variant="technologies" items={project.tags}/></div></details>
      </article>)}
    </section>
}
