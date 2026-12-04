import { useEffect } from "react";
import { Link } from "react-router";
import { PageMeta } from "@/portfolio/components/PageMeta";
import {
  INTERNSHIPS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  internshipDates,
} from "@/portfolio/data";

const featuredProjects = PROJECTS.filter(
  (project) => project.group === "featured",
);

export default function Resume() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="resume-view">
      <PageMeta
        title="Résumé"
        description={PROFILE.resumeDescription}
        path="resume"
      />
      <nav className="resume-toolbar" aria-label="Résumé actions">
        <Link className="button" to="/">
          Back to portfolio
        </Link>
        <div className="resume-actions">
          <a
            className="button button-primary"
            href={`${import.meta.env.BASE_URL}${PROFILE.resumeFilename}`}
            download={PROFILE.resumeFilename}
          >
            Download PDF
          </a>
          <button
            type="button"
            className="button"
            onClick={() => window.print()}
          >
            Print / Save as PDF
          </button>
        </div>
      </nav>
      <main className="resume-paper">
        <header>
          <h1>{PROFILE.name}</h1>
          <p className="resume-role">{PROFILE.role}</p>
          <address>
            <span>{PROFILE.location}</span>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={PROFILE.github}>github.com/Apshaxma</a>
            <a href={PROFILE.linkedin}>LinkedIn</a>
            <a href={PROFILE.website}>apshaxma.github.io/portfolio</a>
          </address>
        </header>
        <section>
          <h2>Professional summary</h2>
          <p>
            {PROFILE.experienceSummary} {PROFILE.projectFocus}{" "}
            {PROFILE.careerGoal}
          </p>
        </section>
        <section>
          <h2>Technical skills</h2>
          <ul className="resume-skills">
            {SKILL_GROUPS.map((group) => (
              <li key={group.title}>
                <strong>{group.title}</strong> — {group.skills.join(", ")}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Internship experience</h2>
          {INTERNSHIPS.map((internship) => (
            <article className="resume-internship" key={internship.company}>
              <h3>
                {internship.title} · {internship.company}
              </h3>
              <p className="resume-internship-meta">
                {internshipDates(internship)}
                {internship.location && ` · ${internship.location}`}
              </p>
              <ul>
                {internship.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
        <section>
          <h2>Selected engineering projects</h2>
          {featuredProjects.map((project) => (
            <article className="resume-project" key={project.id}>
              <h3>
                <a href={project.github}>{project.title}</a>
              </h3>
              <p>
                {project.summary} {project.results[0].value} ·{" "}
                {project.results[0].label}.
              </p>
            </article>
          ))}
        </section>
        <section>
          <h2>Education</h2>
          <h3>{PROFILE.education.degree}</h3>
          <p>
            {PROFILE.education.school}, {PROFILE.education.location} ·{" "}
            {PROFILE.education.years} · CGPA {PROFILE.education.cgpa}
          </p>
        </section>
      </main>
    </div>
  );
}
