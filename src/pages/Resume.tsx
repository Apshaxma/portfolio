import { Printer } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router";
import { PageMeta } from "@/portfolio/components/PageMeta";
import { PROFILE, PROJECTS, SKILL_GROUPS } from "@/portfolio/data";

export default function Resume() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="resume-view">
      <PageMeta
        title="Résumé"
        description="Project-focused résumé for Ashutosh Sharma, AI/ML Engineer."
        path="resume"
      />
      <nav className="resume-toolbar" aria-label="Résumé actions">
        <Link className="button" to="/">
          Back to portfolio
        </Link>
        <button
          type="button"
          className="button button-primary"
          onClick={() => window.print()}
        >
          <Printer size={17} aria-hidden="true" />
          Print / Save as PDF
        </button>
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
          <h2>Profile</h2>
          <p>
            Early-career AI/ML engineer seeking a first full-time role. Builds
            and evaluates Python systems for agent orchestration, retrieval and
            applied machine learning.
          </p>
        </section>
        <section>
          <h2>Selected engineering projects</h2>
          {PROJECTS.map((project) => (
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
          <h2>Education</h2>
          <h3>{PROFILE.education.degree}</h3>
          <p>
            {PROFILE.education.school}, Mumbai · {PROFILE.education.years}
          </p>
        </section>
      </main>
    </div>
  );
}
