import { PROFILE, PROJECTS, SKILL_GROUPS } from "./data.ts";

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const aliases = [
  ["agentic ai system", "agentic ai", "agent orchestration", "dag"],
  ["aerocast", "air quality", "forecasting", "persistence", "aqi"],
  ["folio", "document intelligence", "rag"],
  ["videoiq", "video iq", "video summarizer", "multimodal video"],
  ["veritas", "research workflow"],
  ["bharatvoice", "bharat voice", "asr", "speech engineering"],
];
const contact = `Email Ashutosh at ${PROFILE.email}. LinkedIn: ${PROFILE.linkedin}. GitHub: ${PROFILE.github}. He is based in ${PROFILE.location}.`;
const roles = `Ashutosh is seeking his first full-time role in ${PROFILE.targets}.`;
const employment = `His portfolio documents education and project work. He is seeking his first full-time role in ${PROFILE.targets}.`;
const identity = `${PROFILE.name} is an ${PROFILE.role} based in ${PROFILE.location}. ${roles}`;
const education = `${PROFILE.education.degree}, ${PROFILE.education.school}, ${PROFILE.education.years}.`;
const skills = `His project stack includes ${[...new Set(SKILL_GROUPS.flatMap((group) => group.skills))].join(", ")}.`;
const featured = `Start with ${PROJECTS.filter(
  (project) => project.group === "featured",
)
  .map((project) => project.title)
  .join(
    ", ",
  )}. The research section also covers Veritas AI and BharatVoice AI.`;
const describe = (project: (typeof PROJECTS)[number]) =>
  `${project.title}. ${project.summary} ${project.highlights.join(". ")}. ${project.results[0].value} — ${project.results[0].label}. ${project.limitations}`;

export const KNOWLEDGE_REVISION = "portfolio-case-studies-v3";
export const FALLBACK_REPLY =
  "I can help with Ashutosh’s projects, project limitations, technical skills, education or contact information. Try asking about AeroCast’s validation results or how to reach him.";
export const ASSISTANT_KNOWLEDGE = [
  identity,
  education,
  employment,
  contact,
  skills,
  featured,
  ...PROJECTS.map(
    (project) =>
      `${describe(project)} Results: ${project.results.map(({ value, label }) => `${label}: ${value}`).join("; ")}. Repository: ${project.github}.`,
  ),
].join("\n\n");

export function portfolioReply(question: string): string | undefined {
  const text = ` ${normalize(question)} `;
  const includes = (terms: string[]) =>
    terms.some((term) => text.includes(` ${term} `));
  const matches = PROJECTS.filter((_, index) => includes(aliases[index]));
  const asksAboutLimits = includes([
    "limitation",
    "limitations",
    "weakness",
    "weaknesses",
    "unverified",
    "failed",
    "failures",
  ]);
  if (matches.length) {
    if (asksAboutLimits)
      return matches
        .map((project) => `${project.title}: ${project.limitations}`)
        .join("\n\n");
    if (
      includes([
        "benchmark",
        "benchmarks",
        "performance",
        "metric",
        "metrics",
        "results",
        "evaluation",
        "coverage",
        "test",
        "tests",
        "numbers",
      ])
    ) {
      return matches
        .map(
          (project) =>
            `${project.title}: ${project.results.map(({ value, label }) => `${value} — ${label}`).join("; ")}. ${project.limitations}`,
        )
        .join("\n\n");
    }
    return matches.map(describe).join("\n\n");
  }
  if (asksAboutLimits)
    return PROJECTS.map(
      (project) => `${project.title}: ${project.limitations}`,
    ).join("\n\n");
  if (
    includes([
      "contact",
      "reach",
      "email",
      "linkedin",
      "github",
      "recruiter",
      "location",
    ])
  )
    return contact;
  if (
    includes([
      "employment",
      "professional experience",
      "work experience",
      "internship",
    ])
  )
    return employment;
  if (
    includes([
      "role",
      "roles",
      "job",
      "jobs",
      "hiring",
      "targeting",
      "opportunities",
      "full time",
    ])
  )
    return roles;
  if (
    includes([
      "technology",
      "technologies",
      "tech",
      "skills",
      "stack",
      "tools",
      "language",
      "languages",
    ])
  )
    return skills;
  if (
    includes([
      "project",
      "projects",
      "strongest",
      "portfolio",
      "built",
      "build",
    ])
  )
    return featured;
  if (
    includes(["education", "degree", "study", "college", "tiss", "university"])
  )
    return education;
  if (includes(["who", "ashutosh", "about you", "about him", "introduce"]))
    return identity;
}
