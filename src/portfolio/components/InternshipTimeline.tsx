import { INTERNSHIPS, internshipDates } from "../data";
import { SectionHeading } from "./SectionHeading";

export function InternshipTimeline() {
  return (
    <section
      id="experience"
      className="site-shell site-section"
      aria-labelledby="experience-title"
    >
      <SectionHeading id="experience-title" title="Professional Experience" />
      <ol className="internship-timeline" role="list">
        {INTERNSHIPS.map((internship) => (
          <li key={internship.company} className="internship-entry">
            <article className="detail-panel internship-card">
              <header className="internship-header">
                <div>
                  <h3>{internship.company}</h3>
                  <p className="internship-role">{internship.title}</p>
                </div>
                <div className="internship-meta">
                  <span className="internship-type">{internship.type}</span>
                  <p>{internshipDates(internship)}</p>
                  {internship.location && <p>{internship.location}</p>}
                </div>
              </header>
              <p>{internship.summary}</p>
              <ul className="internship-responsibilities">
                {internship.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
              <ul className="tech-list" aria-label="Technologies">
                {internship.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
