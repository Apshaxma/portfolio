import { Github } from "lucide-react";
import { Link } from "react-router";
import { PROJECTS, type Project } from "../data";
import { ProjectImage } from "./ProjectImage";
import { SectionHeading } from "./SectionHeading";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article id={project.id} className="project-card">
      <Link
        className="project-image"
        to={`/projects/${project.id}`}
        aria-label={`Read the ${project.title} case study`}
      >
        <ProjectImage project={project} />
      </Link>
      <div className="project-body">
        <p className="eyebrow">{project.field}</p>
        <h3>
          <Link to={`/projects/${project.id}`}>{project.title}</Link>
        </h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-problem">{project.problem}</p>
        <ul className="tech-list" aria-label="Technology stack">
          {project.stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <ul className="project-highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <dl className="card-results">
          {project.results.slice(0, 2).map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="button-row project-actions">
          <Link className="button button-tinted" to={`/projects/${project.id}`}>
            Case study<span className="sr-only"> for {project.title}</span>
          </Link>
          <a className="button" href={project.github}>
            <Github size={17} aria-hidden="true" />
            GitHub<span className="sr-only"> for {project.title}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects({ group }: { group: Project["group"] }) {
  const featured = group === "featured";
  const id = featured ? "projects" : "research";
  return (
    <section
      id={id}
      className="site-section site-shell"
      aria-labelledby={`${id}-title`}
    >
      <SectionHeading
        id={`${id}-title`}
        title={
          featured ? "Featured AI/ML projects" : "Additional research projects"
        }
        description={
          featured
            ? "Case studies on how I built, tested and evaluated four systems."
            : "Supervised experiments in evidence-grounded research and multilingual speech."
        }
      />
      <div className="project-grid">
        {PROJECTS.filter((project) => project.group === group).map(
          (project) => (
            <ProjectCard key={project.id} project={project} />
          ),
        )}
      </div>
    </section>
  );
}
