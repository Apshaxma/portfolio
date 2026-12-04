import {
  INTERNSHIPS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  internshipDates,
} from "./data.ts";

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
const roles = `Ashutosh is seeking his first full-time role. His target roles include ${PROFILE.targets.join(", ")}.`;
const internshipList = INTERNSHIPS.map(
  (internship) =>
    `${internship.title} at ${internship.company} (${internshipDates(internship)})`,
).join(", ");
const employment = `Ashutosh has professional internship experience. His roles were ${internshipList}. He is seeking his first full-time AI/ML engineering opportunity.`;
const identity = `${PROFILE.name} is an ${PROFILE.role} based in ${PROFILE.location}. He graduated in ${PROFILE.graduationYear}. ${PROFILE.experienceSummary} ${roles}`;
const education = `${PROFILE.education.degree}, ${PROFILE.education.school}, ${PROFILE.education.location}, ${PROFILE.education.years}. He graduated in ${PROFILE.graduationYear} with a CGPA of ${PROFILE.education.cgpa}.`;
const skills = `His project stack includes ${[...new Set(SKILL_GROUPS.flatMap((group) => group.skills))].join(", ")}.`;
const internshipSkills = `Across his internships, Ashutosh used ${[...new Set(INTERNSHIPS.flatMap((internship) => internship.technologies))].join(", ")}.`;
const featured = `His featured projects are ${PROJECTS.filter(
  (project) => project.group === "featured",
)
  .map((project) => project.title)
  .join(", ")}. His research projects are ${PROJECTS.filter(
  (project) => project.group === "research",
)
  .map((project) => project.title)
  .join(" and ")}.`;

function describeInternship(internship: (typeof INTERNSHIPS)[number]) {
  const location = internship.location ? `, ${internship.location}` : "";
  return `${internship.title} at ${internship.company} (${internshipDates(internship)}${location}). ${internship.summary} ${internship.responsibilities.join(" ")} Technologies included ${internship.technologies.join(", ")}.`;
}

const describe = (project: (typeof PROJECTS)[number]) =>
  `${project.title}. ${project.summary} ${project.highlights.join(". ")}. ${project.results[0].value} — ${project.results[0].label}. ${project.limitations}`;

export const KNOWLEDGE_REVISION = "portfolio-experience-v1";
export const FALLBACK_REPLY =
  "I can help with Ashutosh’s projects, project limitations, internships, technical skills, education or contact information. Try asking about AeroCast’s validation results or how to reach him.";
export const ASSISTANT_KNOWLEDGE = [
  identity,
  education,
  employment,
  ...INTERNSHIPS.map(describeInternship),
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
  // Employer names identify experience even when the question mentions a
  // technology that also matches a project.
  const employers = INTERNSHIPS.filter((internship) =>
    includes(internship.aliases),
  );
  if (employers.length) return employers.map(describeInternship).join("\n\n");
  if (
    includes([
      "intern",
      "internship",
      "internships",
      "companies",
      "employers",
      "worked with",
    ])
  ) {
    if (
      includes([
        "technology",
        "technologies",
        "tech",
        "skills",
        "stack",
        "tools",
      ])
    )
      return internshipSkills;
    return employment;
  }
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
      "full time professional experience",
      "full time employment",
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
    includes([
      "education",
      "educational",
      "degree",
      "cgpa",
      "gpa",
      "study",
      "college",
      "tiss",
      "university",
      "graduation",
      "graduated",
    ])
  )
    return education;
  if (includes(["who", "ashutosh", "about you", "about him", "introduce"]))
    return identity;
}
