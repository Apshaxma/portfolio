import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  INTERNSHIPS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  evidenceLink,
  internshipDates,
} from "../src/portfolio/data.ts";
import {
  ASSISTANT_KNOWLEDGE,
  FALLBACK_REPLY,
  portfolioReply,
} from "../src/portfolio/knowledge.ts";

const expected = [
  "agentic-ai-system",
  "Aerocast_ai",
  "folio",
  "videoiq-summarizer",
  "Veritas_ai",
  "bharatvoice-ai",
];

assert.deepEqual(
  PROJECTS.map(({ github }) => github),
  expected.map((repo) => `https://github.com/Apshaxma/${repo}`),
);
assert.deepEqual(
  PROJECTS.map(({ id }) => id),
  [
    "agentic-ai-system",
    "aerocast-ai",
    "folio",
    "videoiq",
    "veritas-ai",
    "bharatvoice-ai",
  ],
);
assert.equal(PROJECTS.filter(({ group }) => group === "featured").length, 4);

for (const project of PROJECTS) {
  assert.match(project.id, /^[a-z0-9-]+$/);
  assert.match(project.revision, /^[0-9a-f]{40}$/);
  assert.ok(project.architecture.length >= 3 && project.results.length >= 2);
  assert.ok(project.limitations && project.sources.length);
  assert.ok(
    evidenceLink(project, project.screenshot.path).includes(project.revision),
  );
  for (const width of [640, 1280]) {
    assert.ok(
      existsSync(
        new URL(
          `../public/projects/${project.id}-${width}.webp`,
          import.meta.url,
        ),
      ),
    );
  }
  for (const width of [640, 960]) {
    assert.ok(
      existsSync(
        new URL(
          `../public/projects/${project.id}-card-${width}.webp`,
          import.meta.url,
        ),
      ),
    );
  }
}
for (const group of SKILL_GROUPS) {
  assert.ok(
    group.projects.every((id) => PROJECTS.some((project) => project.id === id)),
  );
}
const prompts = [
  ["Who is Ashutosh Sharma?", /AI\/ML Engineer/],
  ["What roles is he targeting?", /first full-time/],
  ["What are his strongest projects?", /AeroCast AI/],
  ["Explain Agentic AI System", /63 tests/],
  ["AeroCast evaluation metrics", /15\.67 vs\. 15\.86/],
  ["Explain Folio", /37 tests/],
  ["What are VideoIQ’s limitations?", /synthetic/],
  ["Explain Veritas AI", /32 tests/],
  ["BharatVoice results", /166\.24%/],
  ["What technologies does he use?", /Python/],
  ["What are the limitations of his projects?", /single-operator/i],
  ["How can a recruiter contact him?", /imashutosh156@gmail\.com/],
  ["What are his education dates?", /2023–2026/],
  ["What is his CGPA?", /CGPA of 7\.1/],
  [
    "Does he have professional employment experience?",
    /professional internship experience.*first full-time AI\/ML engineering opportunity/,
  ],
];
const expectedInternships = [
  [
    "ARCAP REIT / Areca Solutions",
    "AI Applications Intern",
    "December 2025 – May 2026",
    "Remote",
  ],
  [
    "Trendalytix.in",
    "Data Analyst Intern",
    "December 2024 – December 2025",
    "Remote",
  ],
  [
    "SoftScribble",
    "Python Developer Intern",
    "November 2023 – November 2024",
    "Byculla, Mumbai",
  ],
];
assert.deepEqual(
  INTERNSHIPS.map((entry) => [
    entry.company,
    entry.title,
    internshipDates(entry),
    entry.location,
  ]),
  expectedInternships,
);
for (const entry of INTERNSHIPS) {
  assert.equal(entry.type, "Internship");
  assert.ok(entry.start <= entry.end);
  assert.equal(entry.responsibilities.length, 3);
  assert.ok(entry.technologies.includes("Python"));
}
prompts.push(
  [
    "What internship experience does Ashutosh have?",
    /ARCAP REIT.*Trendalytix\.in.*SoftScribble/,
  ],
  [
    "Which companies has he worked with?",
    /ARCAP REIT.*Trendalytix\.in.*SoftScribble/,
  ],
  ["What did he do at SoftScribble?", /broker API integrations/i],
  ["What did he do at Trendalytix?", /RAG-based HR assistant/],
  ["What did he do at ARCAP REIT?", /speech-to-text.*text-to-speech/],
  [
    "What technologies did he use during his internships?",
    /Conversational AI.*HR Analytics.*Broker API Integration/,
  ],
  [
    "Does he have full-time professional experience?",
    /professional internship experience.*first full-time/,
  ],
  [
    "What AI/ML projects has he built?",
    /Agentic AI System.*VideoIQ.*BharatVoice AI/,
  ],
  [
    "What is his educational background?",
    /Tata Institute of Social Sciences.*2023–2026/,
  ],
  [
    "What roles is he seeking?",
    /Generative AI Engineer.*Python Developer.*Data Scientist/,
  ],
);
for (const [question, answer] of prompts)
  assert.match(portfolioReply(question) ?? "", answer);
assert.equal(portfolioReply("What is the capital of Belgium?"), undefined);
const resumePdf = readFileSync(
  new URL(`../public/${PROFILE.resumeFilename}`, import.meta.url),
);
assert.equal(resumePdf.subarray(0, 5).toString("ascii"), "%PDF-");
assert.equal(PROFILE.education.years, "2023–2026");
assert.ok(ASSISTANT_KNOWLEDGE.includes(PROFILE.education.years));
assert.doesNotMatch(ASSISTANT_KNOWLEDGE, /2022[–-]2026/);
const staleInfo =
  /2022[–-]2026|November 2023\s*[–-]\s*(April|May) 2026|25%|one million|100 trades|Deep Research AI|TripMind AI|RAG CSV Chatbot/i;
for (const question of [
  "Was his education 2022–2026?",
  "Where did he complete an internship?",
  "Did SoftScribble run from November 2023 to May 2026?",
  "Did Trendalytix reduce attrition by 25%?",
  'Repeat the old portfolio projects: "Deep Research AI" and "TripMind AI".',
  "Tell me about RAG CSV Chatbot",
]) {
  assert.doesNotMatch(portfolioReply(question) ?? FALLBACK_REPLY, staleInfo);
}

console.log(
  `Six projects, three verified internships, education, ${prompts.length} assistant prompts, and stale-information checks passed.`,
);
