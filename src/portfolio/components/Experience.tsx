import { Database, Focus, GitBranch, GraduationCap } from "lucide-react";
import { Link } from "react-router";
import { PROFILE } from "../data";
import { SectionHeading } from "./SectionHeading";

const capabilities = [
  {
    Icon: GitBranch,
    title: "Workflow reliability",
    description:
      "Bound concurrency, persist checkpoints and make approvals observable.",
    project: "agentic-ai-system",
    label: "Agentic AI System",
  },
  {
    Icon: Focus,
    title: "Evaluation design",
    description:
      "Choose a baseline and metric up front, freeze holdouts and report where the system fails.",
    project: "aerocast-ai",
    label: "AeroCast AI",
  },
  {
    Icon: Database,
    title: "Evidence retrieval",
    description:
      "Compare lexical, dense and hybrid retrieval, then trace an answer back to its source.",
    project: "folio",
    label: "Folio",
  },
];

export function Experience() {
  return (
    <>
      <section
        id="capabilities"
        className="site-section site-shell"
        aria-labelledby="capabilities-title"
      >
        <SectionHeading
          id="capabilities-title"
          title="Engineering capabilities"
          description="The engineering decisions behind my project work."
        />
        <div className="capability-grid">
          {capabilities.map(({ Icon, title, description, project, label }) => (
            <article className="detail-panel" key={title}>
              <Icon className="capability-icon" aria-hidden="true" size={23} />
              <h3>{title}</h3>
              <p>{description}</p>
              <Link className="text-link" to={`/projects/${project}`}>
                {label}
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section
        id="education"
        className="site-section site-shell"
        aria-labelledby="education-title"
      >
        <SectionHeading id="education-title" title="Education" />
        <div className="education-card detail-panel">
          <span className="brand-mark">
            <GraduationCap size={23} aria-hidden="true" />
          </span>
          <div>
            <h3>{PROFILE.education.degree}</h3>
            <p>
              {PROFILE.education.school} · {PROFILE.education.location} · CGPA{" "}
              {PROFILE.education.cgpa}
            </p>
          </div>
          <p className="education-date">{PROFILE.education.years}</p>
        </div>
      </section>
    </>
  );
}
