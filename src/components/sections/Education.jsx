import Cutouts from '../ui/Cutouts'
import Stamp from '../ui/Stamp'

export default function Education({t}){
  return <section id="education">
      <h2>{t.education}</h2><p>{t.edu1}</p><p>{t.edu2}</p>
      <Stamp motif="arch"/>
      <h3>{t.interestsLabel}</h3><Cutouts variant="interests" items={t.interests}/>
    </section>
}
