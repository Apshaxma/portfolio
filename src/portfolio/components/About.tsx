import { PROFILE } from "../data";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section
      id="about"
      className="site-section site-shell split-section"
      aria-labelledby="about-title"
    >
      <SectionHeading id="about-title" title="About me" />
      <div className="prose-copy">
        <p>
          I’m {PROFILE.name}, an {PROFILE.role} based in {PROFILE.location}. I
          graduated in {PROFILE.graduationYear} and am looking for my first
          full-time role. I’m interested in positions such as{" "}
          {PROFILE.targets.join(", ")}.
        </p>
        <p>
          My engineering journey has moved from comparing forecasting baselines
          to building retrieval and agent workflows. I like turning experiments
          into systems someone else can run, inspect and evaluate.
        </p>
      </div>
    </section>
  );
}
