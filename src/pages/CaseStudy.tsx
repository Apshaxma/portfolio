import { Github } from "lucide-react";
import { useEffect } from "react";
import { Link, useLocation, useParams } from "react-router";
import { Navbar } from "@/portfolio/components/Navbar";
import { Footer } from "@/portfolio/components/Footer";
import { PageMeta } from "@/portfolio/components/PageMeta";
import { ProjectImage } from "@/portfolio/components/ProjectImage";
import { PROJECTS, evidenceLink } from "@/portfolio/data";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const { id } = useParams();
  const { hash } = useLocation();
  const project = PROJECTS.find((item) => item.id === id);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [id, hash]);

  if (!project) return <NotFound />;
  return (
    <div className="portfolio-site" id="top">
      <PageMeta
        title={project.title}
        description={project.summary}
        path={`projects/${project.id}`}
      />
      <Navbar />
      <main id="main-content" className="study-shell" tabIndex={-1}>
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to={project.group === "featured" ? "/#projects" : "/#research"}>
            Projects
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Case study</span>
        </nav>
        <header className="study-header">
          <p className="eyebrow">{project.field}</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <ul className="tech-list" aria-label="Technology stack">
            {project.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          <div className="button-row">
            <a className="button button-primary" href={project.github}>
              <Github size={17} aria-hidden="true" />
              GitHub repository
            </a>
            {project.demo && (
              <a className="button" href="#local-demo">
                Run locally
              </a>
            )}
          </div>
        </header>
        <figure className="study-image">
          <a
            href={evidenceLink(project, project.screenshot.path)}
            aria-label={`View the original ${project.title} screenshot on GitHub`}
          >
            <ProjectImage project={project} full />
          </a>
          <figcaption>
            {project.screenshot.alt}.{" "}
            <a href={evidenceLink(project, project.screenshot.path)}>
              Original capture
            </a>
          </figcaption>
        </figure>
        <section className="study-section" aria-labelledby="problem-title">
          <h2 id="problem-title">Problem and objectives</h2>
          <p>{project.problem}</p>
          <ul className="study-list">
            {project.objectives.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </section>
        <section className="study-section" aria-labelledby="architecture-title">
          <h2 id="architecture-title">Architecture and data flow</h2>
          <ol className="architecture" aria-label={`${project.title} workflow`}>
            {project.architecture.map(({ title, detail }) => (
              <li key={title}>
                <span className="diagram-node" aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <h3>Technology decisions</h3>
          <p>{project.decisions}</p>
          <h3>Engineering challenge</h3>
          <p>{project.challenge}</p>
        </section>
        <section className="study-section" aria-labelledby="evaluation-title">
          <h2 id="evaluation-title">Evaluation and results</h2>
          <p>{project.evaluation}</p>
          <dl className="study-results">
            {project.results.map(({ value, label }) => (
              <div className="detail-panel" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <h3>Testing strategy</h3>
          <p>{project.testing}</p>
        </section>
        <section className="study-section" aria-labelledby="limits-title">
          <h2 id="limits-title">Limitations and next steps</h2>
          <p>{project.limitations}</p>
          <p>{project.next}</p>
        </section>
        {project.demo && (
          <section
            id="local-demo"
            className="study-section"
            aria-labelledby="demo-title"
          >
            <h2 id="demo-title">Run the local demo</h2>
            <p>{project.demo.instructions}</p>
            <pre
              className="demo-code"
              tabIndex={0}
              aria-label="Local setup commands"
            >
              <code>{project.demo.commands}</code>
            </pre>
            <a
              className="text-link"
              href={evidenceLink(project, project.demo.source)}
            >
              Full setup instructions on GitHub
            </a>
          </section>
        )}
        <section className="study-section" aria-labelledby="sources-title">
          <h2 id="sources-title">Repository evidence</h2>
          <ul className="study-list source-list">
            <li>
              <a href={evidenceLink(project, "README.md")}>
                README at the reviewed revision
              </a>
            </li>
            {project.sources.map(({ label, path }) => (
              <li key={path}>
                <a href={evidenceLink(project, path)}>{label}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
