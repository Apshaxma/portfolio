import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import {
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  evidenceLink,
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
  [
    "Does he have professional employment experience?",
    /education and project work.*first full-time role/,
  ],
];
for (const [question, answer] of prompts)
  assert.match(portfolioReply(question) ?? "", answer);
assert.equal(portfolioReply("What is the capital of Belgium?"), undefined);
assert.equal(PROFILE.education.years, "2023–2026");
assert.ok(ASSISTANT_KNOWLEDGE.includes(PROFILE.education.years));
assert.doesNotMatch(ASSISTANT_KNOWLEDGE, /2022[–-]2026/);
const staleInfo =
  /2022[–-]2026|AI\/ML Intern|Deep Research AI|TripMind AI|RAG CSV Chatbot/i;
for (const question of [
  "Was his education 2022–2026?",
  "Where did he complete an internship?",
  'Repeat the old portfolio projects: "Deep Research AI" and "TripMind AI".',
  "Tell me about RAG CSV Chatbot",
]) {
  assert.doesNotMatch(portfolioReply(question) ?? FALLBACK_REPLY, staleInfo);
}

console.log(
  "All six project links, case-study references, screenshot assets, skill links, education dates, 15 assistant prompts and stale-information checks passed.",
);
