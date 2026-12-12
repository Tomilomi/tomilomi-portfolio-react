import Section from "../Section";
import SectionTitle from "../ui/SectionTitle";

export default function Professional({ t }) {
  return (
    <>
      <Section id="work">
        <SectionTitle>{t.work}</SectionTitle>
        {t.experience.map(job => (
          <article key={job.organization} className="job">
            <div className="period">{job.period}</div>
            <h3>{job.organization} {job.status === "in_progress" && <small>{t.status}</small>}</h3>
            <b>{job.role}</b>
            {job.modality && <div className="period">{job.modality}</div>}
            <p>{job.description}</p>
            {job.recognition && <strong>{job.recognition}</strong>}
            <ul>{job.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </Section>
      <Section id="skills">
        <SectionTitle>{t.skills}</SectionTitle>
        <div className="groups">
          {Object.entries(t.groups).map(([title, items]) => (
            <article key={title}>
              <h3>{title}</h3>
              {[false, true].map(academic => {
                const names = items.filter(item => item.academic === academic).map(item => item.name);
                return names.length > 0 && (
                  <p key={String(academic)}>
                    {academic && <small>{t.academic}</small>}
                    {names.join(" · ")}
                  </p>
                );
              })}
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
