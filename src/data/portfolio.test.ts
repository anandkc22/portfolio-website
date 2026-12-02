import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  formatStackTags,
  getProjectHeading,
  getStaggerLayoutClass,
} from './projects.ts';
import {
  CAPABILITIES,
  CAPABILITY_FILTERS,
  EDUCATION,
  EXPERIENCE,
  STACK_TICKER_ITEMS,
  collectAllVisibleCopy,
  formatCapabilityHeading,
  formatCapabilitySkills,
  getCapabilityFilterState,
} from './portfolio.ts';

test('no visible copy contains double-slash (//) characters', () => {
  const allCopy = collectAllVisibleCopy(PROJECTS);
  const offending = allCopy.filter((str) => str.includes('//'));
  assert.deepEqual(offending, [], `Found forbidden "//" in copy: ${offending.join(' | ')}`);
});

test('projects dataset has 3 core projects with drawer notes, statuses, and variants', () => {
  assert.equal(PROJECTS.length, 3);
  assert.equal(getProjectHeading(PROJECTS[0]), '01 – DiffGraph');
  assert.equal(PROJECTS[0].variant, 'dark');
  assert.equal(PROJECTS[0].status, 'shipped');
  assert.equal(PROJECTS[0].githubRepoUrl, 'https://github.com/anandkc22/DiffGraph');
  assert.equal(
    formatStackTags(PROJECTS[0].tags),
    'Tree-sitter • NetworkX • FastAPI • React 19 • React Flow • TypeScript'
  );

  assert.equal(getProjectHeading(PROJECTS[1]), '02 – SentinelOps');
  assert.equal(PROJECTS[1].variant, 'accent');
  assert.equal(PROJECTS[1].status, 'shipped');
  assert.equal(PROJECTS[1].githubRepoUrl, 'https://github.com/anandkc22/SentinelOps');
  assert.equal(
    formatStackTags(PROJECTS[1].tags),
    'LangGraph • FastAPI • PostgreSQL (pgvector) • WebSockets • Next.js 15 • React 19'
  );

  assert.equal(getProjectHeading(PROJECTS[2]), '03 – ClauseGuard');
  assert.equal(PROJECTS[2].variant, 'light');
  assert.equal(PROJECTS[2].status, 'shipped');
  assert.equal(PROJECTS[2].githubRepoUrl, 'https://github.com/anandkc22/ClauseGuard');
  assert.equal(
    formatStackTags(PROJECTS[2].tags),
    'FastAPI • PostgreSQL (pgvector) • Ollama • Groq • React 19 • PyJWT'
  );

  for (const project of PROJECTS) {
    assert.ok(project.architecturalSummary.length > 30);
    assert.ok(project.problemToSolution.problem.length > 20);
    assert.ok(project.problemToSolution.solution.length > 20);
    assert.ok(project.verifiedMetrics.length >= 3);
    assert.ok(project.fullStack.length >= project.tags.length);
  }
});

test('stagger layout classes alternate left, right, left across projects', () => {
  assert.match(getStaggerLayoutClass(0), /md:mr-auto/);
  assert.match(getStaggerLayoutClass(1), /md:ml-auto/);
  assert.match(getStaggerLayoutClass(2), /md:mr-auto/);
  assert.match(getStaggerLayoutClass(3), /md:mr-auto/);
});

test('capabilities cover all 4 engineering pillars, filter pills, and highlight logic', () => {
  assert.equal(CAPABILITIES.length, 4);
  assert.deepEqual(
    CAPABILITY_FILTERS.map((f) => f.label),
    ['ALL', 'FRONTEND', 'BACKEND', 'AI & AGENTS', 'CLOUD & DATA']
  );

  assert.equal(getCapabilityFilterState('frontend', 'all'), 'default');
  assert.equal(getCapabilityFilterState('ai-agents', 'ai-agents'), 'highlighted');
  assert.equal(getCapabilityFilterState('frontend', 'ai-agents'), 'dimmed');

  assert.equal(formatCapabilityHeading(CAPABILITIES[0]), '01 – FRONTEND & MOTION');
  assert.equal(formatCapabilityHeading(CAPABILITIES[1]), '02 – BACKEND & REAL-TIME');
  assert.equal(formatCapabilityHeading(CAPABILITIES[2]), '03 – AI & AGENTS');
  assert.equal(formatCapabilityHeading(CAPABILITIES[3]), '04 – CLOUD & VECTOR DATA');

  assert.match(formatCapabilitySkills(CAPABILITIES[0].skills), /React\.js/);
  assert.match(formatCapabilitySkills(CAPABILITIES[1].skills), /FastAPI/);
  assert.match(formatCapabilitySkills(CAPABILITIES[2].skills), /Gemini Live/);
  assert.match(formatCapabilitySkills(CAPABILITIES[3].skills), /GCP \(Cloud Run\)/);
});

test('experience bullets reflect the three TCS deliverables', () => {
  assert.equal(EXPERIENCE.bullets.length, 3);
  const joined = EXPERIENCE.bullets.join(' ').toLowerCase();
  assert.equal(joined.includes('servicenow'), true);
  assert.equal(joined.includes('telecom'), true);
  assert.equal(joined.includes('ai learning platform'), true);
  assert.equal(joined.includes('rag'), true);
  assert.equal(joined.includes('azure'), true);
  assert.equal(joined.includes('google cloud'), true);
});

test('education and stack ticker match specification', () => {
  assert.equal(EDUCATION.cgpa, 'CGPA: 7.47');
  assert.deepEqual(STACK_TICKER_ITEMS, [
    'REACT',
    'TYPESCRIPT',
    'FASTAPI',
    'LANGGRAPH',
    'GEMINI LIVE',
    'RAG',
    'AZURE',
    'GCP',
  ]);
});
