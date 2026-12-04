const internshipFocus =
  "Python development, data analytics and AI applications";

export const PROFILE = {
  name: "Ashutosh Sharma",
  role: "AI/ML Engineer",
  initials: "AS",
  location: "Mumbai, India",
  email: "imashutosh156@gmail.com",
  github: "https://github.com/Apshaxma",
  linkedin: "https://www.linkedin.com/in/ashutosh-sharma-339074368/",
  website: "https://apshaxma.github.io/portfolio/",
  availability: "Open to full-time opportunities",
  targets: [
    "AI Engineer",
    "Machine Learning Engineer",
    "Generative AI Engineer",
    "Applied AI Engineer",
    "Python Developer",
    "Data Scientist",
  ],
  graduationYear: 2026,
  experienceSummary: `AI/ML graduate with internship experience in ${internshipFocus}.`,
  projectFocus:
    "I build and evaluate systems for machine learning, conversational AI, agent workflows, document retrieval and Python backends.",
  careerGoal: "Seeking my first full-time AI/ML engineering opportunity.",
  seoDescription: `Ashutosh Sharma, AI/ML Engineer and 2026 graduate with internship experience in ${internshipFocus}. Explore projects in machine learning, generative AI, RAG and agent workflows.`,
  resumeDescription: `Résumé of Ashutosh Sharma, AI/ML Engineer and 2026 graduate, covering internships in ${internshipFocus} and selected engineering projects.`,
  resumeFilename: "ashutosh-sharma-resume.pdf",
  education: {
    degree: "B.Sc. in Artificial Intelligence and Machine Learning",
    school: "Tata Institute of Social Sciences (TISS)",
    location: "Mumbai",
    years: "2023–2026",
    cgpa: 7.1,
  },
} as const;

export const NAV_LINKS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

type Month =
  `${number}-${"01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12"}`;

type Internship = {
  company: string;
  title: string;
  type: "Internship";
  start: Month;
  end: Month;
  location?: string;
  aliases: string[];
  summary: string;
  responsibilities: [string, string, string];
  technologies: string[];
};

export const INTERNSHIPS: Internship[] = [
  {
    company: "ARCAP REIT / Areca Solutions",
    title: "AI Applications Intern",
    type: "Internship",
    start: "2025-12",
    end: "2026-05",
    location: "Remote",
    aliases: ["arcap", "areca", "ai applications intern"],
    summary:
      "Contributed to conversational voice AI applications and model integration.",
    responsibilities: [
      "Contributed to voice AI workflows combining speech-to-text, LLMs and text-to-speech.",
      "Assisted with integrating AI models into application workflows.",
      "Tested conversational pipelines and investigated response quality, integration failures and edge cases.",
    ],
    technologies: [
      "Python",
      "Generative AI",
      "LLMs",
      "Speech-to-Text",
      "Text-to-Speech",
      "Conversational AI",
      "API Integration",
    ],
  },
  {
    company: "Trendalytix.in",
    title: "Data Analyst Intern",
    type: "Internship",
    start: "2024-12",
    end: "2025-12",
    location: "Remote",
    aliases: ["trendalytix", "data analyst intern"],
    summary: "Worked on HR analytics and an internal knowledge assistant.",
    responsibilities: [
      "Preprocessed HR data and supported structured reporting on workforce trends.",
      "Contributed to dashboards for exploring HR metrics and workforce patterns.",
      "Supported document retrieval and response testing for a RAG-based HR assistant.",
    ],
    technologies: [
      "Python",
      "Data Analysis",
      "Data Preprocessing",
      "Data Visualization",
      "HR Analytics",
      "RAG",
      "NLP",
      "LLM Applications",
    ],
  },
  {
    company: "SoftScribble",
    title: "Python Developer Intern",
    type: "Internship",
    start: "2023-11",
    end: "2024-11",
    location: "Byculla, Mumbai",
    aliases: ["softscribble", "soft scribble", "python developer intern"],
    summary: "Contributed to Python automation and broker API integrations.",
    responsibilities: [
      "Contributed to Python automation tools for business workflows.",
      "Supported broker API integrations, trade execution, data handling and monitoring.",
      "Assisted with debugging, testing and maintaining Python applications.",
    ],
    technologies: [
      "Python",
      "REST APIs",
      "Broker API Integration",
      "Automation",
      "Data Processing",
      "Debugging",
      "Software Testing",
    ],
  },
];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatMonth(value: Month) {
  const [year, month] = value.split("-");
  return `${months[Number(month) - 1]} ${year}`;
}

export function internshipDates({ start, end }: Internship) {
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}

type Evidence = { label: string; value: string };
type Node = { title: string; detail: string };

export type Project = {
  id: string;
  title: string;
  field: string;
  group: "featured" | "research";
  summary: string;
  problem: string;
  github: string;
  revision: string;
  screenshot: { path: string; alt: string; width: number; height: number };
  stack: string[];
  highlights: string[];
  results: Evidence[];
  objectives: string[];
  architecture: Node[];
  decisions: string;
  challenge: string;
  evaluation: string;
  testing: string;
  limitations: string;
  next: string;
  demo?: { commands: string; instructions: string; source: string };
  sources: { label: string; path: string }[];
};

export const PROJECTS: Project[] = [
  {
    id: "agentic-ai-system",
    title: "Agentic AI System",
    field: "Agent orchestration",
    group: "featured",
    summary:
      "A framework-independent Python engine for running and recovering agent workflows.",
    problem:
      "Independent tasks should overlap, while dependencies, retries and approvals remain inspectable.",
    github: "https://github.com/Apshaxma/agentic-ai-system",
    revision: "99c5789dede611ecc1d96db4470d7f172bfe318d",
    screenshot: {
      path: "docs/assets/dag-execution.png",
      width: 1440,
      height: 1050,
      alt: "Agentic AI System dashboard showing parallel tasks, downstream dependencies and the running execution trace",
    },
    stack: ["Python", "asyncio", "FastAPI", "SQLite", "SSE", "Docker"],
    highlights: [
      "Validated DAGs with bounded concurrent attempts",
      "Persistent checkpoints and real-time SSE replay",
      "Human approval gates and failure recovery",
    ],
    results: [
      { value: "63 tests", label: "On Python 3.12, 3.13 and 3.14" },
      { value: "97.69%", label: "Combined coverage on Python 3.12" },
      { value: "3.42×", label: "Synthetic I/O speedup at four vs. one slot" },
      {
        value: "96 runs",
        label:
          "480 tasks across six load waves, with zero duplicate attempts observed",
      },
    ],
    objectives: [
      "Make dependency ordering and attempt limits explicit.",
      "Expose state changes to the operator and recover interrupted work.",
    ],
    architecture: [
      {
        title: "Task input",
        detail:
          "Select a trusted workflow template and validate its parameters.",
      },
      {
        title: "DAG planner",
        detail: "Validate dependencies and instantiate the task graph.",
      },
      {
        title: "Scheduler",
        detail: "Admit ready tasks into bounded asyncio attempt slots.",
      },
      {
        title: "Execution and checkpoints",
        detail:
          "Journal task transitions in SQLite. SSE streams and replays persisted events.",
      },
      {
        title: "Approval or retry",
        detail:
          "A gated export waits without a slot. Interrupted or retryable attempts re-enter scheduling under policy.",
      },
      {
        title: "Final output",
        detail:
          "Dependent tasks join evidence and the run records its terminal outcome.",
      },
    ],
    decisions:
      "Trusted Python templates and asyncio make scheduler behavior inspectable. SQLite preserves run state and event order. FastAPI exposes HTTP operations and SSE lets the browser observe changes without polling.",
    challenge:
      "A waiting approval or backoff must release its attempt slot. The journal persists retry deadlines and operator decisions so a restarted process can recover the run.",
    evaluation:
      "Nine paired measurements followed warm-up on a synthetic DAG with sixteen 40 ms waits and one join. Median elapsed time fell from 791.812 ms to 231.648 ms. The separate load harness submitted six waves of sixteen runs, each with four roots and a join, and recorded six excess submissions rejected.",
    testing:
      "Unit and regression tests cover graph validation, providers, evidence and failure transitions. HTTP integration covers approval and SSE. Browser and process tests exercise approval and abrupt server restart. Branch-only coverage was 94.78% in the Python 3.12 audit.",
    limitations:
      "Single-operator local prototype. The speedup measures cooperative simulated I/O. The native Ollama holdout completed only 2/10 answers under the audit’s strict grading.",
    next: "Evaluate answer selection on independently labeled workflows and benchmark scheduler behavior with additional workload mixes.",
    demo: {
      commands:
        "uv sync --locked --python 3.12\nuv run --locked uvicorn app:app --host 127.0.0.1 --port 8000 --timeout-graceful-shutdown 5",
      instructions:
        "Open localhost:8000. Run an offline workflow and inspect the graph, event stream and approval gate.",
      source: "docs/DEMO_GUIDE.md",
    },
    sources: [
      { label: "Independent audit", path: "docs/INDEPENDENT_AUDIT.md" },
      {
        label: "Paired benchmark samples",
        path: "docs/evidence/independent/revised-scheduler.json",
      },
      {
        label: "Load-test record",
        path: "docs/evidence/independent/load.json",
      },
      { label: "Load harness", path: "benchmarks/load.py" },
    ],
  },
  {
    id: "aerocast-ai",
    title: "AeroCast AI",
    field: "Time-series forecasting",
    group: "featured",
    summary:
      "A reproducible next-day air-quality forecasting study with an inference API and dashboard.",
    problem:
      "A credible historical AQI forecast needs chronological validation, a strong baseline and calibrated uncertainty.",
    github: "https://github.com/Apshaxma/Aerocast_ai",
    revision: "77d221a61ec3de09f63ce8e5471f20aa020c396e",
    screenshot: {
      path: "docs/figures/dashboard.png",
      width: 1400,
      height: 1140,
      alt: "AeroCast dashboard showing a historical Mumbai forecast and its prediction interval",
    },
    stack: ["Python", "scikit-learn", "FastAPI", "Docker"],
    highlights: [
      "Expanding time splits and causal lag features",
      "Persistence beat random forest on validation MAE",
      "Prediction intervals with separate peak-event scoring",
    ],
    results: [
      {
        value: "15.67 vs. 15.86",
        label: "Validation MAE, persistence vs. random forest",
      },
      { value: "15.12 AQI", label: "Held-out MAE on 727 city-days" },
      {
        value: "92.6%",
        label: "Overall coverage of nominal 90% prediction intervals",
      },
      { value: "62.9%", label: "Interval coverage on observed AQI above 200" },
    ],
    objectives: [
      "Compare forecasting candidates under a declared metric.",
      "Publish reproducible, versioned forecasts and report interval behavior.",
    ],
    architecture: [
      {
        title: "Historical data",
        detail: "Verify the archive checksum and schema.",
      },
      {
        title: "Daily feature pipeline",
        detail:
          "Reindex city calendars and construct causal lag and rolling features.",
      },
      {
        title: "Model selection",
        detail:
          "Score candidates with expanding temporal folds and select on MAE.",
      },
      {
        title: "Calibration and test",
        detail:
          "Calibrate separately, score the frozen test block and record a versioned run.",
      },
      {
        title: "Serving",
        detail:
          "FastAPI and the dashboard consume eligible issuance features and the active run.",
      },
    ],
    decisions:
      "A reproducible CLI prepares data and trains scikit-learn candidates. A local run registry records provenance. FastAPI uses the same forecast contract as the dashboard, and Docker packages inference.",
    challenge:
      "Missing dates can turn a row shift into a mislabeled horizon. Daily calendar alignment and fold-local preprocessing guard against look-ahead and incorrect day alignment.",
    evaluation:
      "On 1,778 validation forecasts, persistence had 0.19 points lower MAE than the random forest, so the prespecified criterion selected persistence. The paired difference interval spans zero. The final test block and unseen-city Chennai check were scored separately.",
    testing:
      "The repository supplies pytest, typing and reproducibility checks, plus an independent replay that reproduced forecast records byte for byte.",
    limitations:
      "Historical archive ending July 2020, one daily horizon and uneven monitoring. High-pollution days were materially undercovered. The study serves historical demonstrations.",
    next: "Evaluate a newer archive with publication vintages and test interval calibration on severe pollution episodes.",
    demo: {
      commands:
        "uv sync --locked\nuv run aerocast download\nuv run aerocast validate\nuv run aerocast train\nuv run aerocast dashboard",
      instructions:
        "Use Python 3.12 and uv. Acquire the data through the documented workflow, then open localhost:8000 and browse a historical issuance.",
      source: "docs/DEMO_GUIDE.md",
    },
    sources: [
      { label: "Evaluation report", path: "docs/EVALUATION_REPORT.md" },
      { label: "Experiment protocol", path: "docs/UPGRADE_PLAN.md" },
      { label: "Recorded experiment", path: "docs/experiment.json" },
    ],
  },
  {
    id: "folio",
    title: "Folio — Document Intelligence",
    field: "Retrieval-augmented generation",
    group: "featured",
    summary:
      "A local-first document workspace that links answers to the passages they quote.",
    problem:
      "Document search and question answering need traceable evidence and a way to inspect where retrieval breaks down.",
    github: "https://github.com/Apshaxma/folio",
    revision: "7ab901823e3dfd09d32df60d83e8719bef49af39",
    screenshot: {
      path: "docs/assets/reading-room.png",
      width: 1420,
      height: 1050,
      alt: "Folio reading room with a document answer, citation and source passage",
    },
    stack: ["Python", "FastAPI", "SQLite", "BM25", "MiniLM", "TinyBERT"],
    highlights: [
      "Persistent ingestion with collection-scoped SQLite storage",
      "Dense and BM25 search combined with Reciprocal Rank Fusion",
      "Cross-encoder reranking and source-linked answers",
    ],
    results: [
      {
        value: "37 tests",
        label: "Local suite passed, 91% statement coverage",
      },
      {
        value: "1.000",
        label: "Dense workshop Recall@3 on the labeled corpus",
      },
      { value: "6/13", label: "Dense workshop answer passes" },
      { value: "1/4", label: "Workshop unknowns correctly abstained" },
    ],
    objectives: [
      "Persist document ingestion and make selected passages inspectable.",
      "Compare retrieval methods separately from answer quality.",
    ],
    architecture: [
      {
        title: "Upload and ingest",
        detail:
          "Parse, chunk and queue local documents. Persist documents, jobs and chunks in SQLite.",
      },
      {
        title: "Rank evidence",
        detail:
          "Search a scoped collection with dense or BM25 ranking. Hybrid mode fuses both rank lists.",
      },
      {
        title: "Optional rerank",
        detail: "Apply a TinyBERT cross-encoder to the hybrid candidate set.",
      },
      {
        title: "Answer and cite",
        detail:
          "The offline selector returns quoted evidence, with abstention or retrieval-only responses where applicable.",
      },
    ],
    decisions:
      "The default demo uses deterministic local retrieval without model downloads. Learned comparisons use pinned MiniLM and TinyBERT on CPU. FastAPI separates ingestion, retrieval and answer endpoints.",
    challenge:
      "A retriever can surface the correct document while the answerer selects a nearby but irrelevant sentence. Evaluation grades ranking, answer content and abstention separately.",
    evaluation:
      "The original field-manual corpus had 29 questions and overlapping development facts. A frozen workshop set added 13 questions and eight documents. Workshop dense nDCG@3 was 1.000, versus 0.959 for hybrid and reranked. The workshop grader required every marked source sentence and rejected extra claims.",
    testing:
      "Offline ingestion, retrieval and provider-failure regressions run with pytest. Hosted adapter behavior is covered with test doubles.",
    limitations:
      "Small corpora, with development overlap on the field-manual set. A traceable citation can still quote the wrong fact. The workshop abstention rate was 1/4 on unknown questions.",
    next: "Expand unseen document collections and evaluate abstention and passage selection under stricter held-out labeling.",
    demo: {
      commands:
        "uv sync --frozen --no-dev\nuv run --no-sync python -m app.cli demo\nuv run --no-sync uvicorn app.main:app --host 127.0.0.1 --no-access-log",
      instructions:
        "Open localhost:8000. Try a question in the seeded reading room, then open its cited source.",
      source: "README.md",
    },
    sources: [
      { label: "Independent audit", path: "docs/INDEPENDENT_AUDIT.md" },
      {
        label: "Measured retrieval results",
        path: "README.md#measured-results",
      },
      { label: "Release decision", path: "docs/RELEASE_READINESS.md" },
    ],
  },
  {
    id: "videoiq",
    title: "VideoIQ Summarizer",
    field: "Multimodal evidence retrieval",
    group: "featured",
    summary:
      "A local video workspace for finding timestamped speech, screen text and sampled frames.",
    problem:
      "Searchable transcripts omit on-screen evidence, and summary citations must lead back to a real time range.",
    github: "https://github.com/Apshaxma/videoiq-summarizer",
    revision: "e2e89996dc8151a20bd43a2e7cc86a7b1dce3138",
    screenshot: {
      path: "docs/media/workspace.png",
      width: 1360,
      height: 1220,
      alt: "VideoIQ workspace showing a cited OCR result beside the source video frame",
    },
    stack: ["Python", "FastAPI", "Whisper", "Tesseract", "FFmpeg", "CLIP"],
    highlights: [
      "Optional local Whisper and imported timestamped captions",
      "OCR, semantic search and exploratory CLIP frame retrieval",
      "Extractive answers with playable citations",
    ],
    results: [
      {
        value: "26/40",
        label:
          "Original synthetic tasks with all required evidence in the top five using transcript + OCR",
      },
      {
        value: "10/20",
        label:
          "Fresh synthetic retrieval tasks completed by default transcript + OCR",
      },
      {
        value: "13/20",
        label: "Fresh extractive answers with all required evidence",
      },
      {
        value: "32/32",
        label: "Fresh citations resolved, with 20 matching required targets",
      },
    ],
    objectives: [
      "Unify speech, OCR and frames on a shared timeline.",
      "Measure retrieval, answer support and citation resolution separately.",
    ],
    architecture: [
      {
        title: "Media input",
        detail: "Accept a local clip and optional caption file.",
      },
      {
        title: "Extract evidence",
        detail:
          "Use FFmpeg, imported timestamps or optional Whisper, and OCR over sampled frames.",
      },
      {
        title: "Index and retrieve",
        detail:
          "Rank time-aligned evidence. Optional CLIP and temporal expansion add exploratory candidates.",
      },
      {
        title: "Inspect citations",
        detail:
          "Validate citation targets and seek directly to the cited interval in the player.",
      },
    ],
    decisions:
      "Imported captions and local OCR keep the default demo credential-free. Optional pinned speech and vision models expand modalities. Extractive answers keep evidence available for playback.",
    challenge:
      "Temporal expansion improves recall but can add irrelevant results. On the fresh challenge, the CLIP-plus-expansion configuration reached 19/20 complete retrieval tasks at 27.4% evidence precision.",
    evaluation:
      "Compare transcript-only, transcript plus OCR, temporal expansion and CLIP on labeled synthetic tasks. Original top-five recovery moved from 6/40 for transcript alone to 26/40 with OCR. The fresh run also separates citation resolution from matches to required targets.",
    testing:
      "The repository’s pytest suite checks indexing, time ranges, citations and API behavior. The submitted audit reports 25 tests and 90% statement coverage for that candidate.",
    limitations:
      "Every evaluated video corpus was synthetic. Natural-media generalization and visual appearance reasoning remain unverified. The original corpus included only two main visual shots per video.",
    next: "Test longer natural videos with independently labeled moments and tune expansion against both recall and precision.",
    demo: {
      commands:
        "uv sync --locked --python 3.12\nuv run --locked python -m evaluation.fixtures\nuv run --locked uvicorn videoiq.api:app --host 127.0.0.1 --port 8000",
      instructions:
        "Install FFmpeg, FFprobe, Tesseract English and DejaVu Sans Bold on Linux. In localhost:8000, upload the generated orbital clip and optional transcript, then search for the NIGHT slide text.",
      source: "README.md#run-the-credential-free-demo",
    },
    sources: [
      { label: "Evaluation report", path: "docs/EVALUATION_REPORT.md" },
      { label: "Independent audit", path: "docs/INDEPENDENT_AUDIT.md" },
    ],
  },
  {
    id: "veritas-ai",
    title: "Veritas AI",
    field: "Evidence-grounded research",
    group: "research",
    summary:
      "A supervised LangGraph research prototype with plan approval and passage-level traceability.",
    problem:
      "A research finding needs a verified source and must answer the actual question, including its conditions.",
    github: "https://github.com/Apshaxma/Veritas_ai",
    revision: "7cc5a7a718b0d22db9d38db5c762df3f27cc2398",
    screenshot: {
      path: "assets/workspace.png",
      width: 1360,
      height: 900,
      alt: "Veritas workspace showing the research question, plan and approval controls",
    },
    stack: ["Python", "LangGraph", "FastAPI", "SQLite"],
    highlights: [
      "Operator-approved plans and bounded search budgets",
      "Structured finding extraction with claim-level citations",
      "Evidence verification and contradiction reporting",
    ],
    results: [
      { value: "32 tests", label: "Local suite passed" },
      {
        value: "7/16",
        label:
          "Complete answers on the repaired frozen challenge, up from 4/16",
      },
      {
        value: "12/12",
        label: "Repaired citations resolved, with 8/12 findings relevant",
      },
    ],
    objectives: [
      "Make research plans reviewable before execution.",
      "Separate passage-level verification from relevance and completeness.",
    ],
    architecture: [
      {
        title: "Plan and approve",
        detail: "Review the question and approve a bounded search plan.",
      },
      {
        title: "Retrieve and extract",
        detail:
          "LangGraph searches, deduplicates and extracts evidence. SQLite persists the checkpoint and budget.",
      },
      {
        title: "Verify and report",
        detail:
          "Resolve passages and offsets, group contradictions and check report citations.",
      },
    ],
    decisions:
      "LangGraph expresses the bounded workflow. The credential-free demonstration uses captured catalog data and labeled synthetic evidence.",
    challenge:
      "A citation can resolve correctly while the reported quantity or conditions answer a different question. The challenge scores evidence and answer relevance separately.",
    evaluation:
      "The separately frozen 16-question challenge measured complete answers, relevant findings and passage recovery. The repaired run recovered 8/21 required passages, unchanged from the submitted run.",
    testing:
      "Offline workflow, retrieval, provider and API regression tests accompany the frozen benchmark and Docker smoke check.",
    limitations:
      "Supervised, single-worker local prototype. Independent human adjudication and hosted live-web retrieval remain unverified.",
    next: "Add independently adjudicated cases and improve evidence coverage on questions with tightly scoped conditions.",
    demo: {
      commands: "uv sync --frozen\nuv run --frozen python main.py",
      instructions:
        "Open localhost:8000, approve the prefilled research plan and follow a citation in the resulting report.",
      source: "docs/DEMO_GUIDE.md",
    },
    sources: [
      { label: "State graph", path: "docs/ARCHITECTURE.md" },
      { label: "Independent audit", path: "docs/INDEPENDENT_AUDIT.md" },
      { label: "Case-level evidence", path: "docs/audit-data/repaired.json" },
    ],
  },
  {
    id: "bharatvoice-ai",
    title: "BharatVoice AI",
    field: "Speech engineering",
    group: "research",
    summary:
      "A supervised multilingual speech prototype with local recognition, editing and approval flows.",
    problem:
      "Speech-driven actions need a transcript review step and explicit approval before simulated transactions.",
    github: "https://github.com/Apshaxma/bharatvoice-ai",
    revision: "ca8e0bb9f69ac9f687a8bde4742b76fc2c5c7910",
    screenshot: {
      path: "docs/screenshots/transcript.png",
      width: 1280,
      height: 720,
      alt: "BharatVoice local workspace showing the transcript review and editing interface",
    },
    stack: ["Python", "TypeScript", "React", "Bun", "faster-whisper", "Convex"],
    highlights: [
      "Local Whisper tiny INT8 inference on completed utterances",
      "Editable transcripts before conversational tool execution",
      "Explicit approval for simulated transactions",
    ],
    results: [
      {
        value: "148.01%",
        label: "Pooled WER on the submitted 80-recording model-selection set",
      },
      { value: "166.24%", label: "Pooled WER on 28 reserved human recordings" },
      {
        value: "11/12",
        label:
          "Separate text-only scripts passed intent and grounded completion checks",
      },
    ],
    objectives: [
      "Measure local ASR on human audio and make transcription errors correctable.",
      "Require explicit approval for simulated transactional actions.",
    ],
    architecture: [
      {
        title: "Capture audio",
        detail: "Process a completed utterance in the loopback speech service.",
      },
      {
        title: "Transcribe locally",
        detail:
          "Whisper tiny INT8 decodes the speech and returns an editable draft.",
      },
      {
        title: "Review and submit",
        detail:
          "The operator corrects and submits the transcript for conversational tool routing.",
      },
      {
        title: "Confirm simulation",
        detail:
          "Transactional tools require explicit confirmation before the local simulation completes.",
      },
    ],
    decisions:
      "Local inference keeps speech processing on the trusted machine. The text-only test path isolates dialogue behavior from recognition errors.",
    challenge:
      "Quiet audio and insertion-heavy outputs distorted early ASR results. The repair uses float PCM and bounded gain and keeps review mandatory.",
    evaluation:
      "The 28 reserved human clips contained seven each in English, Hindi, Marathi and Tamil. English scored 17.24% WER while the other three exceeded 100%. WER can exceed 100% when insertions accumulate.",
    testing:
      "Bun and Python regressions cover dialogue, approval, storage and speech processing. Text-only completion and human-recording ASR are reported separately.",
    limitations:
      "Recognition needs close review, especially for Indic languages. Human multilingual voice task completion, live streaming and code-switching accuracy remain unverified.",
    next: "Expand human evaluation and improve quiet-audio and Indic transcription before widening access.",
    demo: {
      commands: "bun install --frozen-lockfile\nbun run dev --strictPort",
      instructions:
        "Use the local workspace shown in the repository guide. Try the text simulation or configure the loopback speech service before testing audio.",
      source: "README.md",
    },
    sources: [
      { label: "Final validation", path: "docs/FINAL_VALIDATION.md" },
      { label: "ASR error analysis", path: "docs/ASR_ERROR_ANALYSIS.md" },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Programming",
    skills: ["Python", "SQL / SQLite", "TypeScript", "JavaScript"],
    projects: ["agentic-ai-system", "bharatvoice-ai"],
  },
  {
    title: "Machine learning",
    skills: [
      "scikit-learn",
      "Feature engineering",
      "Model evaluation",
      "Time-series forecasting",
    ],
    projects: ["aerocast-ai"],
  },
  {
    title: "Generative AI",
    skills: [
      "Agent orchestration",
      "RAG",
      "LangGraph",
      "Vector search",
      "Retrieval evaluation",
    ],
    projects: ["agentic-ai-system", "folio", "veritas-ai"],
  },
  {
    title: "Speech and vision",
    skills: [
      "Whisper inference",
      "ASR evaluation",
      "OCR",
      "Multimodal retrieval",
    ],
    projects: ["videoiq", "bharatvoice-ai"],
  },
  {
    title: "Backend and infrastructure",
    skills: [
      "FastAPI",
      "REST",
      "SSE",
      "Docker",
      "Linux",
      "Git",
      "pytest",
      "GitHub Actions",
    ],
    projects: ["agentic-ai-system", "aerocast-ai", "videoiq"],
  },
];

export function evidenceLink(project: Project, path: string) {
  return `${project.github}/blob/${project.revision}/${path}`;
}
