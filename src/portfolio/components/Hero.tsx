import { FileText, Github, Linkedin, Terminal } from "lucide-react";
import { Link } from "react-router";
import { PROFILE } from "../data";

export function Hero() {
  return (
    <section className="hero site-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="availability">
          <span aria-hidden="true" />
          {PROFILE.availability}
        </p>
        <h1 id="hero-title">
          Hi, I’m Ashutosh
          <br className="hero-break" /> Sharma
          <span className="hero-period">.</span>
        </h1>
        <p className="hero-role">{PROFILE.role}</p>
        <p className="hero-description">
          I build intelligent systems with machine learning, generative AI and
          Python. My projects span agent workflows, document retrieval and
          forecasting, with an emphasis on measuring where each approach works
          and where it falls short.
        </p>
        <div className="button-row">
          <Link className="button button-primary" to="/#projects">
            View projects
          </Link>
          <Link className="button" to="/resume">
            <FileText size={17} aria-hidden="true" />
            View résumé
          </Link>
        </div>
        <div className="hero-links">
          <a href={PROFILE.github}>
            <Github size={18} aria-hidden="true" />
            GitHub
          </a>
          <a href={PROFILE.linkedin}>
            <Linkedin size={17} aria-hidden="true" />
            LinkedIn
          </a>
        </div>
      </div>
      <aside className="hero-terminal" aria-label="Engineering profile">
        <div className="terminal-header">
          <span>
            <Terminal size={17} aria-hidden="true" />
            engineering.profile
          </span>
          <span className="terminal-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="terminal-body">
          <p className="terminal-command">
            <span aria-hidden="true">$</span> cat focus.yaml
          </p>
          <dl className="terminal-config">
            <div>
              <dt>language</dt>
              <dd>Python</dd>
            </div>
            <div>
              <dt>focus</dt>
              <dd>
                <ul>
                  <li>Applied machine learning</li>
                  <li>Agentic AI systems</li>
                  <li>Retrieval-augmented generation</li>
                  <li>Python backend engineering</li>
                </ul>
              </dd>
            </div>
            <div>
              <dt>practice</dt>
              <dd>AI evaluation and engineering</dd>
            </div>
          </dl>
        </div>
        <div className="terminal-footer">
          <span aria-hidden="true">~/</span> {PROFILE.location}
        </div>
      </aside>
    </section>
  );
}
