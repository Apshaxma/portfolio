import { Link } from "react-router";
import { PROJECTS, SKILL_GROUPS } from "../data";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section
      className="site-section site-shell"
      id="skills"
      aria-labelledby="skills-title"
    >
      <SectionHeading
        id="skills-title"
        title="Technical skills"
        description="Tools and methods I’ve used in the projects above."
      />
      <div className="skills-grid">
        {SKILL_GROUPS.map(({ title, skills, projects }) => (
          <article className="detail-panel skill-panel" key={title}>
            <h3>{title}</h3>
            <ul className="tech-list">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <ul
              className="skill-evidence"
              aria-label={`Project evidence for ${title}`}
            >
              {projects.map((id) => (
                <li key={id}>
                  <Link to={`/projects/${id}`}>
                    {PROJECTS.find((project) => project.id === id)?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
