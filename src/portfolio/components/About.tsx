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
          I’m Ashutosh Sharma, an AI/ML engineer based in Mumbai. I’m looking
          for my first full-time role in AI/ML, Machine Learning, Applied AI or
          Generative AI engineering.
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
