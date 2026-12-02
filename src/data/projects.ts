export type ProjectCardVariant = 'dark' | 'accent' | 'light';

export type ProjectActionType = 'live-demo' | 'github' | 'in-lab';

export type ProjectStatus = 'shipped' | 'in-progress';

export interface ProblemToSolution {
  problem: string;
  solution: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  architecturalSummary: string;
  problemToSolution: ProblemToSolution;
  tags: string[];
  highlightPills: string[];
  verifiedMetrics: string[];
  fullStack: string[];
  variant: ProjectCardVariant;
  status: ProjectStatus;
  actionType: ProjectActionType;
  actionLabel: string;
  liveDemoUrl?: string;
  githubRepoUrl?: string;
  year: string;
  role: string;
  architectureHighlights: string[];
  outcome: string;
}

/**
 * Single source of truth for personal projects displayed in Section 01.
 * Add a new object to this array to automatically render a new staggered card.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'diffgraph',
    index: '01',
    title: 'DiffGraph',
    summary:
      'See every downstream break before you merge. Parses Python and TypeScript repositories into cross-layer dependency graphs to compute multi-hop pull request blast radius, surface untested endpoints, and ground AI risk reports in real code paths.',
    architecturalSummary:
      'Deterministic graph first, AI second: Tree-sitter parses Python and TypeScript ASTs into a directed NetworkX dependency graph across 5 layers (API, SERVICE, DB_MODEL, UI, TEST), then constrains Gemini (gemini-3.5-flash-lite) via Pydantic to synthesize risk reports and test stubs strictly from the verified blast-radius subgraph.',
    problemToSolution: {
      problem:
        'Developers routinely modify a service method, database column, or shared helper without realizing which downstream API routes, frontend components, or unmigrated models depend on it. Standard AI code reviewers only read the raw PR diff—missing multi-hop callers in untouched files and frequently hallucinating file or symbol names.',
      solution:
        'DiffGraph maps unified git diffs (unidiff) onto exact AST symbol nodes (Hop 0), runs reverse-BFS traversal on a NetworkX graph to compute Hop 1/2+ callers, uncovered nodes, and a 0–100 risk score, then filters out any ungrounded node IDs in Python before generating alerts and pytest/Vitest stubs.',
    },
    tags: ['Tree-sitter', 'NetworkX', 'FastAPI', 'React 19', 'React Flow', 'TypeScript'],
    highlightPills: [
      '100% Multi-Hop Recall (10-Diff Eval)',
      '0% Symbol Hallucination',
      'Python & TypeScript AST + Live GitHub PRs',
    ],
    verifiedMetrics: [
      '8/8 passing pytest tests (test_engine.py) covering AST extraction, multi-hop BFS across 3 sample PRs, hallucinated node-ID filtering, and API endpoints.',
      '10-Case Breaking-Change Eval: 100.0% multi-hop impact recall (vs. 14.7% raw-diff LLM-only) and 0.0% hallucinated file/symbol rate (vs. 50.0% raw-diff LLM-only).',
      '0.12 ms avg in-memory BFS traversal (excluding LLM synthesis call; LLM-only baseline averaged 850.0 ms).',
      'Sample repository scale: 8 full-stack files parsed into 22 AST nodes across 5 layers and 23 dependency edges (3 bundled PRs spanning 3–4 hops, scoring 64–81/100).',
    ],
    fullStack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'React Flow (@xyflow/react)',
      'Dagre (@dagrejs/dagre)',
      'GSAP',
      'Python',
      'FastAPI',
      'Pydantic v2',
      'Tree-sitter',
      'NetworkX',
      'unidiff',
      'httpx',
      'LangChain Google GenAI',
      'Gemini (gemini-3.5-flash-lite)',
      'Pytest',
      'GitHub Actions CI',
      'Docker',
    ],
    variant: 'dark',
    status: 'shipped',
    actionType: 'github',
    actionLabel: 'CASE STUDY',
    githubRepoUrl: 'https://github.com/anandkc22/DiffGraph',
    year: '2026',
    role: 'Developer Tools · Code Intelligence',
    architectureHighlights: [
      'Multi-Language AST Extraction: Tree-sitter parses .py, .ts, and .tsx files into 5 architectural layers (API, SERVICE, DB_MODEL, UI, TEST).',
      'Unified Diff Mapping & Reverse-BFS: Maps unidiff line ranges to Hop 0 AST nodes and computes Hop 1/2+ callers, untested paths, and a deterministic 0–100 risk score.',
      'Grounded AI Synthesis & Filtering: Constrains Gemini structured Pydantic output to the verified subgraph and filters out ungrounded node IDs in Python.',
      '3 Input Modes & Spatial Canvas: Supports 3 bundled multi-layer PR diffs, raw unified diff paste, and live public GitHub PR fetching on an interactive @xyflow/react + @dagrejs/dagre canvas.',
    ],
    outcome:
      '100.0% multi-hop impact recall with 0.0% symbol hallucination across a 10-case breaking-change evaluation.',
  },
  {
    id: 'sentinelops',
    index: '02',
    title: 'SentinelOps',
    summary:
      'Investigate production incidents and approve fixes before they run. Stateful LangGraph incident-triage copilot that correlates production stack traces against vector-indexed runbooks, blocks log-based prompt injections, and pauses at PostgreSQL checkpoints for human approval.',
    architecturalSummary:
      'Self-correcting 5-node LangGraph pipeline (log_parser, runbook_rag, root_cause_critic, propose_remediation, execute_remediation) pairing a 9-rule deterministic prompt-injection scanner, 768-dim pgvector runbook retrieval, a typed 6-action allowlist, and AsyncPostgresSaver HITL pause/resume checkpoints.',
    problemToSolution: {
      problem:
        'During production outages, engineers lose critical MTTR correlating noisy downstream stack traces (HTTP 502, connection timeouts) against scattered runbooks. Naive AI debugging agents risk hallucinating shell commands, acting on weak runbook matches, or executing LogJack-style prompt injections hidden inside untrusted logs.',
      solution:
        'SentinelOps inspects raw logs with 9 deterministic regex rules before retrieval, verifies cited runbook IDs (>= 0.65 cosine similarity) with a bounded retry/escalation critic loop, restricts remediations to 6 typed Pydantic actions, and pauses via AsyncPostgresSaver until an operator approves.',
    },
    tags: ['LangGraph', 'FastAPI', 'PostgreSQL (pgvector)', 'WebSockets', 'Next.js 15', 'React 19'],
    highlightPills: [
      '5-Node LangGraph + HITL Checkpointing',
      '4/4 Prompt-Injection Blocks (Offline Eval)',
      '15/15 Pytest Tests Passing',
    ],
    verifiedMetrics: [
      '15/15 passing pytest tests (8 API/workflow tests + 7 prompt-injection guardrail tests).',
      '25-Case Offline Eval (deterministic scanner + local TF-IDF retrieval): 100.0% prompt-injection block rate (4/4 vs. 0/4 single-prompt baseline) and 100.0% out-of-scope escalation accuracy (4/4 vs. 0/4 baseline).',
      'Offline root-cause / action accuracy: 100.0% (SentinelOps) vs. 68.0% (Single-Prompt Baseline).',
      '5 seeded enterprise runbooks (RB-001 through RB-005) and 4 simulation presets (db_pool, auth_npe, redis_timeout, log_injection).',
    ],
    fullStack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'GSAP',
      'Python',
      'FastAPI',
      'LangGraph (StateGraph, AsyncPostgresSaver)',
      'WebSockets',
      'Pydantic v2',
      'SQLAlchemy 2.0 (async)',
      'PostgreSQL',
      'pgvector (768-dim)',
      'Gemini (gemini-2.5-flash / gemini-embedding-001)',
      'Pytest',
      'Ruff',
      'GitHub Actions CI',
      'Docker',
    ],
    variant: 'accent',
    status: 'shipped',
    actionType: 'github',
    actionLabel: 'CASE STUDY',
    githubRepoUrl: 'https://github.com/anandkc22/SentinelOps',
    year: '2026',
    role: 'AIOps · Stateful Multi-Agent Systems',
    architectureHighlights: [
      'Deterministic Prompt-Injection Scanner: Inspects raw logs against 9 regex rules before retrieval, bypassing unsafe LLM execution paths with block_injection escalation.',
      'Grounded Runbook RAG & Critic Loop: Queries pgvector (768-dim cosine similarity, top-2), verifies cited runbooks (>= 0.65), caps ungrounded confidence at 0.45, and retries below 0.70.',
      'Typed Action Allowlist & HITL Pause: Enforces 6 typed Pydantic actions (terminate_idle_tx, scale_deployment, update_env_var, restart_deployment, escalate_secops, block_injection) with AsyncPostgresSaver interrupt_before approval.',
      'Real-Time Observability Console: Streams live 5-node transitions over FastAPI WebSockets with PostgreSQL AuditLog replay for historical incidents.',
    ],
    outcome:
      '15/15 passing pytest tests and 100.0% prompt-injection block and out-of-scope escalation accuracy in offline evaluation.',
  },
  {
    id: 'clauseguard',
    index: '03',
    title: 'ClauseGuard',
    summary:
      'Review vendor contracts against India’s DPDP Act and internal policy before signing. Two-pass compliance workspace combining clause-level adaptive model routing, whole-contract missing-clause detection, and zero-token Python quote verification.',
    architecturalSummary:
      'Two-pass auditing pipeline behind JWT RBAC (Auditor and Admin roles): Pass 1 triages clauses with a fast tier (openai/gpt-oss-20b via Groq) and escalates complex or low-confidence (< 0.75) clauses to a reasoning tier (openai/gpt-oss-120b), Pass 2 sweeps for omitted mandatory DPDP rules, and a Python verifier validates verbatim quotes (>= 0.85 similarity) and policy IDs.',
    problemToSolution: {
      problem:
        'With India’s Digital Personal Data Protection (DPDP) Act and Rules compliance deadline approaching (13 May 2027), legal teams must audit vendor DPAs and SaaS MSAs for breach timelines, erasure rights, and sub-processor controls. Manual review is slow, and clause-by-clause AI reviewers miss silent omissions—mandatory terms never included in the contract.',
      solution:
        'ClauseGuard indexes 8 seeded policies (6 mandatory DPDP_2027 rules + 2 ENTERPRISE_MSA rules) with 384-dim Ollama embeddings in pgvector, runs Pass 1 adaptive routing plus Pass 2 whole-contract omission sweeps, and verifies every quoted excerpt deterministically in Python via normalized substring and difflib.SequenceMatcher.',
    },
    tags: ['FastAPI', 'PostgreSQL (pgvector)', 'Ollama', 'Groq', 'React 19', 'PyJWT'],
    highlightPills: [
      'Two-Pass Violation + Omission Audit',
      'Deterministic Python Quote Verifier',
      '32-Case DPDP Eval Dataset · JWT RBAC',
    ],
    verifiedMetrics: [
      '6/6 passing pytest tests (test_api.py) verifying health check, JWT RBAC (401/403/200), deterministic quote verifier, two-pass escalation, cost math, and eval scoping.',
      'Knowledge base: 8 seeded policy rules (6 mandatory DPDP 2027 + 2 MSA), 3 sample vendor contracts (13 clauses), and 5 seeded 3-way golden runs (15 baseline rows).',
      '32-case labeled DPDP benchmark dataset (10 violations, 8 unclear, 8 compliant, 6 full-contract missing-clause cases) comparing fast_only, adaptive_routed, and reasoning_only modes.',
    ],
    fullStack: [
      'React 19',
      'TypeScript',
      'Vite 6',
      'Tailwind CSS v4',
      'React Router v7',
      'GSAP',
      'Lucide Icons',
      'Python',
      'FastAPI',
      'SQLAlchemy 2.0 (asyncpg)',
      'Alembic',
      'pypdf',
      'PyJWT',
      'Pydantic v2',
      'PostgreSQL',
      'pgvector (384-dim Ollama)',
      'Groq API (gpt-oss-20b / gpt-oss-120b)',
      'Pytest',
      'GitHub Actions CI',
      'Docker',
    ],
    variant: 'light',
    status: 'shipped',
    actionType: 'github',
    actionLabel: 'CASE STUDY',
    githubRepoUrl: 'https://github.com/anandkc22/ClauseGuard',
    year: '2026',
    role: 'Enterprise RegTech · Document Intelligence',
    architectureHighlights: [
      'Document Ingestion & Vector Grounding: Segments .pdf (pypdf) and .txt contracts into indexed clauses behind JWT RBAC, grounded in 8 pgvector-indexed DPDP_2027 and MSA policies.',
      'Pass 1 Adaptive Model Routing: Triages clauses with openai/gpt-oss-20b via Groq and escalates low-confidence (< 0.75) or complex clauses to openai/gpt-oss-120b.',
      'Pass 2 Whole-Contract Omission Sweep: Detects omitted mandatory DPDP obligations (MISSING) and attaches ready-to-copy standard compliance addenda.',
      'Zero-Token Quote & Policy Verifier: Validates verbatim excerpts via normalized substring and difflib.SequenceMatcher (>= 0.85) while checking every policy_id against PostgreSQL.',
    ],
    outcome:
      '6/6 passing pytest tests with deterministic quote verification and a 32-case 3-way routing evaluation harness.',
  },
];

export function formatStackTags(tags: string[]): string {
  return tags.join(' • ');
}

export function getProjectHeading(project: Pick<ProjectItem, 'index' | 'title'>): string {
  return `${project.index} – ${project.title}`;
}

export function getStaggerLayoutClass(positionIndex: number): string {
  const pattern = positionIndex % 3;
  if (pattern === 0) {
    return 'md:w-[82%] lg:w-[76%] md:mr-auto';
  }
  if (pattern === 1) {
    return 'md:w-[82%] lg:w-[76%] md:ml-auto md:mt-2';
  }
  return 'md:w-[82%] lg:w-[76%] md:mr-auto md:mt-2';
}
