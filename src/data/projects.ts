export type ProjectCardVariant = 'dark' | 'accent' | 'light';

export type ProjectActionType = 'live-demo' | 'github' | 'in-lab';

export type ProjectStatus = 'shipped' | 'in-progress';

export interface ProblemToSolution {
  problem: string;
  solution: string;
}

export interface ProjectStackGroup {
  category: string;
  items: string[];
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
  stackGroups: ProjectStackGroup[];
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
      'Built on a deterministic-first pipeline: Tree-sitter parses Python and TypeScript ASTs into a directed NetworkX dependency graph across five layers (API, Service, DB Model, UI, Test), then constrains Gemini synthesis to the verified blast-radius subgraph.',
    problemToSolution: {
      problem:
        'Developers routinely modify a service method, database column, or shared helper without seeing which downstream API routes, UI components, or models depend on it. Standard AI reviewers inspect only the raw diff—missing multi-hop callers and hallucinating symbol names.',
      solution:
        'Maps unified git diffs onto exact AST symbol nodes (Hop 0), runs reverse-BFS graph traversal to uncover Hop 1/2+ callers and untested paths, computes a deterministic 0–100 risk score, and filters out ungrounded references before generating risk reports and test stubs.',
    },
    tags: ['Tree-sitter', 'NetworkX', 'FastAPI', 'React 19', 'React Flow', 'TypeScript'],
    highlightPills: [
      '100% Multi-Hop Recall (10-Diff Eval)',
      '0% Symbol Hallucination',
      'Python & TypeScript AST + Live GitHub PRs',
    ],
    verifiedMetrics: [
      'Achieved 100.0% multi-hop impact recall (vs. 14.7% for raw-diff LLM review) across a 10-case breaking-change evaluation.',
      'Reduced hallucinated file and symbol references to 0.0% (vs. 50.0% for raw-diff LLM review) via deterministic subgraph filtering.',
      'In-memory BFS graph traversal completes in 0.12 ms on average before AI risk synthesis.',
      'Tested end-to-end across AST extraction, multi-hop graph traversal, hallucination filtering, and live GitHub PR fetching.',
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
      'Gemini',
      'GitHub Actions CI',
      'Docker',
    ],
    stackGroups: [
      {
        category: 'Frontend & Spatial Canvas',
        items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'React Flow', 'Dagre', 'GSAP'],
      },
      {
        category: 'Static Analysis & Backend',
        items: ['Python', 'FastAPI', 'Pydantic v2', 'Tree-sitter', 'NetworkX', 'unidiff', 'httpx'],
      },
      {
        category: 'AI Synthesis & Delivery',
        items: ['LangChain Google GenAI', 'Gemini', 'GitHub Actions CI', 'Docker'],
      },
    ],
    variant: 'dark',
    status: 'shipped',
    actionType: 'github',
    actionLabel: 'CASE STUDY',
    githubRepoUrl: 'https://github.com/anandkc22/DiffGraph',
    year: '2026',
    role: 'Developer Tools · Code Intelligence',
    architectureHighlights: [
      'Multi-Language AST Extraction: Parses .py, .ts, and .tsx files into five architectural layers (API, Service, DB Model, UI, Test).',
      'Unified Diff Mapping & Reverse-BFS: Maps diff line ranges onto Hop 0 nodes to trace Hop 1/2+ callers, untested paths, and a deterministic 0–100 risk score.',
      'Grounded AI Synthesis & Filtering: Constrains structured output to the verified subgraph and strips ungrounded node IDs in Python.',
      'Spatial Blueprint Workspace: Supports bundled multi-layer PR diffs, raw unified diff paste, and live public GitHub PR fetching on an interactive graph canvas.',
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
      'Self-correcting five-node LangGraph workflow pairing a deterministic prompt-injection scanner, 768-dim pgvector runbook retrieval, similarity-gated citation checks, a strictly typed remediation allowlist, and persistent PostgreSQL Human-in-the-Loop checkpoints.',
    problemToSolution: {
      problem:
        'During production outages, engineers lose critical MTTR correlating noisy stack traces against scattered runbooks. Meanwhile, unconstrained AI agents risk hallucinating shell commands, acting on weak matches, or falling victim to prompt injections hidden in untrusted logs.',
      solution:
        'Inspects raw logs with deterministic guardrail rules before retrieval, verifies cited runbooks with a bounded retry and escalation loop, restricts fixes to six typed remediation actions, and pauses execution via PostgreSQL checkpoints until an operator approves.',
    },
    tags: ['LangGraph', 'FastAPI', 'PostgreSQL (pgvector)', 'WebSockets', 'Next.js 15', 'React 19'],
    highlightPills: [
      '5-Node LangGraph + HITL Checkpointing',
      '100% Prompt-Injection Block Rate (Eval)',
      'Real-Time Trace & Audit Replay',
    ],
    verifiedMetrics: [
      'Blocked 100.0% of prompt-injection cases (4/4 vs. 0/4 single-prompt baseline) in a 25-case offline security and triage evaluation.',
      'Achieved 100.0% out-of-scope escalation accuracy (4/4 vs. 0/4 baseline) and 100.0% offline root-cause action accuracy (vs. 68.0% baseline).',
      'Tested across API workflows, checkpoint pause/resume state transitions, and prompt-injection guardrail defenses.',
      'Seeded with 5 enterprise runbooks and 4 live incident simulations including DB pool exhaustion, Redis timeouts, and log injection.',
    ],
    fullStack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'GSAP',
      'Python',
      'FastAPI',
      'LangGraph',
      'WebSockets',
      'Pydantic v2',
      'SQLAlchemy 2.0',
      'PostgreSQL',
      'pgvector (768-dim)',
      'Gemini',
      'GitHub Actions CI',
      'Docker',
    ],
    stackGroups: [
      {
        category: 'Observability Frontend',
        items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'GSAP'],
      },
      {
        category: 'Orchestration & Streaming',
        items: ['Python', 'FastAPI', 'LangGraph (StateGraph)', 'AsyncPostgresSaver', 'WebSockets', 'Pydantic v2'],
      },
      {
        category: 'Vector Data, AI & Infra',
        items: ['PostgreSQL', 'pgvector (768-dim)', 'SQLAlchemy 2.0', 'Gemini', 'GitHub Actions CI', 'Docker'],
      },
    ],
    variant: 'accent',
    status: 'shipped',
    actionType: 'github',
    actionLabel: 'CASE STUDY',
    githubRepoUrl: 'https://github.com/anandkc22/SentinelOps',
    year: '2026',
    role: 'AIOps · Stateful Multi-Agent Systems',
    architectureHighlights: [
      'Deterministic Injection Scanner: Inspects raw logs against nine rules before retrieval, bypassing unsafe LLM execution paths with immediate security escalation.',
      'Grounded Runbook RAG & Critic Loop: Queries pgvector cosine similarity, verifies cited runbooks against threshold gates, and escalates mismatched incidents.',
      'Typed Action Allowlist & HITL Pause: Enforces six strictly typed remediation actions rendered deterministically and pauses execution until human approval.',
      'Real-Time Observability Console: Streams live five-node state transitions over FastAPI WebSockets with PostgreSQL AuditLog replay.',
    ],
    outcome:
      '100.0% prompt-injection block rate and out-of-scope escalation accuracy across a 25-case offline triage evaluation.',
  },
  {
    id: 'clauseguard',
    index: '03',
    title: 'ClauseGuard',
    summary:
      'Review vendor contracts against India’s DPDP Act and internal policy before signing. Two-pass compliance workspace combining clause-level adaptive model routing, whole-contract missing-clause detection, and zero-token Python quote verification.',
    architecturalSummary:
      'Two-pass auditing architecture behind JWT role-based access control: Pass 1 triages clauses with a fast model and escalates complex or low-confidence clauses to a reasoning tier, Pass 2 sweeps for silent omissions, and a deterministic Python verifier checks every quote and policy citation.',
    problemToSolution: {
      problem:
        'With India’s DPDP Act compliance deadline approaching (13 May 2027), legal teams must audit vendor DPAs and MSAs for breach timelines, erasure rights, and sub-processor controls. Manual review is slow, and clause-by-clause AI tools miss mandatory obligations omitted altogether.',
      solution:
        'Indexes mandatory DPDP and MSA rules with local pgvector embeddings, runs clause-level adaptive routing followed by a whole-contract omission sweep, and validates every verbatim excerpt deterministically in Python via normalized substring and sequence matching.',
    },
    tags: ['FastAPI', 'PostgreSQL (pgvector)', 'Ollama', 'Groq', 'React 19', 'PyJWT'],
    highlightPills: [
      'Two-Pass Violation + Omission Audit',
      'Deterministic Python Quote Verifier',
      '32-Case DPDP Eval · JWT RBAC',
    ],
    verifiedMetrics: [
      'Evaluated around a 32-case labeled DPDP benchmark comparing fast-only, adaptive-routed, and reasoning-only execution modes.',
      'Validated end-to-end across JWT RBAC permissions, deterministic quote verification, two-pass escalation logic, and routing cost calculations.',
      'Indexes 8 regulatory and MSA policy rules alongside sample vendor agreements and baseline benchmark telemetry.',
      'Eliminates fabricated citations by verifying every quoted excerpt (>= 0.85 similarity) and policy ID directly in Python.',
    ],
    fullStack: [
      'React 19',
      'TypeScript',
      'Vite 6',
      'Tailwind CSS v4',
      'React Router v7',
      'GSAP',
      'Python',
      'FastAPI',
      'SQLAlchemy 2.0',
      'Alembic',
      'pypdf',
      'PyJWT',
      'Pydantic v2',
      'PostgreSQL',
      'pgvector (384-dim Ollama)',
      'Groq API',
      'GitHub Actions CI',
      'Docker',
    ],
    stackGroups: [
      {
        category: 'Legal Workspace UI',
        items: ['React 19', 'TypeScript', 'Vite 6', 'Tailwind CSS v4', 'React Router v7', 'GSAP'],
      },
      {
        category: 'API, Parsing & Auth',
        items: ['Python', 'FastAPI', 'SQLAlchemy 2.0', 'Alembic', 'pypdf', 'PyJWT', 'Pydantic v2'],
      },
      {
        category: 'Embeddings, Routing & CI',
        items: ['PostgreSQL', 'pgvector (384-dim Ollama)', 'Groq API', 'GitHub Actions CI', 'Docker'],
      },
    ],
    variant: 'light',
    status: 'shipped',
    actionType: 'github',
    actionLabel: 'CASE STUDY',
    githubRepoUrl: 'https://github.com/anandkc22/ClauseGuard',
    year: '2026',
    role: 'Enterprise RegTech · Document Intelligence',
    architectureHighlights: [
      'Document Ingestion & Grounding: Segments PDF and text contracts into indexed clauses behind Auditor/Admin JWT RBAC, grounded in pgvector-indexed DPDP and MSA rules.',
      'Pass 1 Adaptive Model Routing: Triages clauses on a fast tier and escalates low-confidence (< 0.75) or complex clauses to a stronger reasoning tier.',
      'Pass 2 Whole-Contract Omission Sweep: Detects missing mandatory DPDP obligations and attaches ready-to-copy standard compliance addenda.',
      'Zero-Token Quote & Policy Verifier: Validates verbatim excerpts via normalized substring and sequence matching while verifying every policy ID against PostgreSQL.',
    ],
    outcome:
      'Verified two-pass violation and omission detection with deterministic quote validation and a 32-case adaptive routing benchmark.',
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
