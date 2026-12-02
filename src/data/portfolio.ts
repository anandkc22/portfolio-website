import { PROJECTS, type ProjectItem } from './projects.ts';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ExperienceDeliverable {
  title: string;
  summary: string;
  tags: string[];
}

export interface ExperienceEntry {
  heading: string;
  role: string;
  organization: string;
  location: string;
  bullets: string[];
  deliverables: ExperienceDeliverable[];
}

export interface EducationEntry {
  heading: string;
  degree: string;
  institutionNote: string;
  cgpa: string;
  bullets: string[];
}

export interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export const SITE_META = {
  brandMark: 'AKC',
  brandLines: ['ANAND', 'KC'] as const,
  cvUrl: '/Anand-KC-Resume.pdf',
  heroMarginLabel: 'INDIA — 1.5+ YRS EXP',
  heroHeadlineLines: ['ANAND KC', 'FULL-STACK &', 'AI ENGINEER'] as const,
  heroHeadlineSegments: [
    { solid: 'ANAND ', outline: 'KC' },
    { solid: 'FULL-S', outline: 'TACK &' },
    { solid: 'AI ENG', outline: 'INEER' },
  ] as const,
  heroSummary:
    'Designing and building modern web applications, intelligent systems, and reliable software end to end.',
  heroStampText: 'BUILD • 2026 • BUILD • 2026 • ',
  email: 'kcanand555@gmail.com',
  phone: '+91 8129975669',
  location: 'Kochi, Kerala, India',
  copyright: '© 2026 ANAND KC',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'PROJECTS', href: '#projects' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

export const STACK_TICKER_ITEMS: string[] = [
  'REACT',
  'TYPESCRIPT',
  'FASTAPI',
  'LANGGRAPH',
  'GEMINI LIVE',
  'RAG',
  'AZURE',
  'GCP',
];

export type CapabilityFilterId = 'all' | 'frontend' | 'backend' | 'ai-agents' | 'cloud-data';

export interface CapabilityFilterItem {
  id: CapabilityFilterId;
  label: string;
}

export interface CapabilityCategory {
  index: string;
  filterId: Exclude<CapabilityFilterId, 'all'>;
  title: string;
  skills: string[];
}

export const CAPABILITY_FILTERS: CapabilityFilterItem[] = [
  { id: 'all', label: 'ALL' },
  { id: 'frontend', label: 'FRONTEND' },
  { id: 'backend', label: 'BACKEND' },
  { id: 'ai-agents', label: 'AI & AGENTS' },
  { id: 'cloud-data', label: 'CLOUD & DATA' },
];

export const CAPABILITIES: CapabilityCategory[] = [
  {
    index: '01',
    filterId: 'frontend',
    title: 'FRONTEND & MOTION',
    skills: [
      'React.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Vite',
      'Tailwind CSS',
      'Zustand',
      'Redux',
      'GSAP',
      'Playwright',
      'HTML5',
      'CSS3',
    ],
  },
  {
    index: '02',
    filterId: 'backend',
    title: 'BACKEND & REAL-TIME',
    skills: [
      'Python',
      'FastAPI',
      'Pydantic',
      'Node.js',
      'WebSockets',
      'RESTful APIs',
      'OpenAPI / Swagger',
      'Postman',
      'Pytest',
    ],
  },
  {
    index: '03',
    filterId: 'ai-agents',
    title: 'AI & AGENTS',
    skills: [
      'Generative AI & LLMs',
      'LangChain',
      'LangGraph',
      'RAG & Reranking',
      'MCP',
      'Adaptive Model Routing',
      'Gemini Live',
      'Azure OpenAI',
      'Voice AI Agents',
      'LLM Tool-Calling',
      'Tree-sitter',
      'NetworkX',
      'Prompt Engineering',
    ],
  },
  {
    index: '04',
    filterId: 'cloud-data',
    title: 'CLOUD & VECTOR DATA',
    skills: [
      'PostgreSQL & pgvector',
      'Redis',
      'MongoDB',
      'Google Firestore',
      'Azure Cosmos DB',
      'Azure AI Search',
      'SQLAlchemy & Alembic',
      'Microsoft Azure',
      'GCP (Cloud Run)',
      'Microsoft SSO (Entra ID)',
      'JWT & RBAC',
      'Docker & CI/CD',
      'Git & GitHub Actions',
    ],
  },
];

export function getCapabilityFilterState(
  categoryFilterId: Exclude<CapabilityFilterId, 'all'>,
  activeFilter: CapabilityFilterId
): 'default' | 'highlighted' | 'dimmed' {
  if (activeFilter === 'all') {
    return 'default';
  }
  return categoryFilterId === activeFilter ? 'highlighted' : 'dimmed';
}

export const EXPERIENCE: ExperienceEntry = {
  heading: 'EXPERIENCE — TCS',
  role: 'Full-Stack & AI Engineer (May 2025 – Present)',
  organization: 'Tata Consultancy Services (TCS)',
  location: 'Kochi, Kerala, India',
  bullets: [
    'Enterprise ServiceNow RAG Assistant: Owned the React, TypeScript, and Tailwind CSS frontend and implemented Microsoft SSO authentication, Cosmos DB data layer workflows, and FastAPI backend integration; indexed 200+ pages across 4 enterprise manuals in Azure AI Search with Azure OpenAI, retrieval reranking, and live ServiceNow ticket lookups.',
    'Telecom Voice AI Support Agent: Engineered real-time FastAPI and WebSocket backend orchestration on Google Cloud and Firestore using Gemini Live, Vobiz, LangChain, and RAG, improving response latency and voice UX via prompt engineering, background noise reduction, and barge-in handling.',
    'AI Learning Platform: Built an end-to-end interactive learning platform (React, TypeScript, FastAPI, LangChain, RAG, MongoDB) featuring an AI mentor, image and voice-backed explanations, live discussion chat, leaderboards, and automated completion certificate generation.',
  ],
  deliverables: [
    {
      title: 'Enterprise ServiceNow RAG Assistant',
      summary:
        'Owned the React/TypeScript frontend, Microsoft SSO, Cosmos DB workflows, and FastAPI integration; indexed 200+ manual pages in Azure AI Search with reranking and live ServiceNow lookups.',
      tags: ['React', 'FastAPI', 'Azure AI Search', 'Azure OpenAI', 'Cosmos DB'],
    },
    {
      title: 'Telecom Voice AI Support Agent',
      summary:
        'Engineered real-time FastAPI and WebSocket voice orchestration on Google Cloud and Firestore with Gemini Live, Vobiz, LangChain, noise reduction, and barge-in handling.',
      tags: ['Gemini Live', 'FastAPI', 'WebSockets', 'Firestore', 'LangChain'],
    },
    {
      title: 'AI Learning Platform',
      summary:
        'Built an end-to-end interactive learning platform featuring an AI mentor, image and voice-backed explanations, live discussion chat, leaderboards, and automated completion certificates.',
      tags: ['React', 'TypeScript', 'FastAPI', 'RAG', 'MongoDB'],
    },
  ],
};

export const EDUCATION: EducationEntry = {
  heading: 'EDUCATION',
  degree: "B.Voc in Software Development — St. Albert's College",
  institutionNote: 'Autonomous, Ernakulam, Kerala (September 2021 – March 2024)',
  cgpa: 'CGPA: 7.47',
  bullets: [
    'Specialized in Software Engineering, Full-Stack Architecture, and Applied Web Technologies.',
    'Completed applied coursework and academic builds in algorithmic systems, relational databases, and distributed web applications.',
  ],
};

export const FOOTER_LINKS: FooterLinkItem[] = [
  { label: 'GITHUB', href: 'https://github.com/anandkc22', external: true },
  { label: 'LINKEDIN', href: 'https://linkedin.com/in/anandkc22', external: true },
  { label: 'RESUME', href: '/Anand-KC-Resume.pdf', external: true },
];

export function formatCapabilitySkills(skills: string[]): string {
  return `${skills.join(', ')}.`;
}

export function formatCapabilityHeading(category: Pick<CapabilityCategory, 'index' | 'title'>): string {
  return `${category.index} – ${category.title}`;
}

export function collectAllVisibleCopy(projects: ProjectItem[] = PROJECTS): string[] {
  const strings: string[] = [
    SITE_META.brandMark,
    ...SITE_META.brandLines,
    SITE_META.heroMarginLabel,
    ...SITE_META.heroHeadlineLines,
    ...SITE_META.heroHeadlineSegments.flatMap((seg) => [seg.solid, seg.outline]),
    SITE_META.heroSummary,
    SITE_META.heroStampText,
    SITE_META.email,
    SITE_META.phone,
    SITE_META.location,
    SITE_META.copyright,
    ...NAV_LINKS.map((l) => l.label),
    ...STACK_TICKER_ITEMS,
    'PERSONAL PROJECTS',
    'SELECTED RECENT BUILDS',
    '02',
    'TECHNICAL SKILLS',
    'ENGINEERING CAPABILITIES',
    EXPERIENCE.heading,
    EXPERIENCE.role,
    EXPERIENCE.organization,
    EXPERIENCE.location,
    ...EXPERIENCE.bullets,
    EDUCATION.heading,
    EDUCATION.degree,
    EDUCATION.institutionNote,
    EDUCATION.cgpa,
    ...EDUCATION.bullets,
    "LET'S BUILD SOMETHING BOLD",
    'IN LAB — COMING SOON',
    'COPIED TO CLIPBOARD',
    ...CAPABILITY_FILTERS.map((f) => f.label),
    ...FOOTER_LINKS.map((l) => l.label),
  ];

  for (const project of projects) {
    strings.push(
      project.index,
      project.title,
      project.summary,
      project.architecturalSummary,
      project.problemToSolution.problem,
      project.problemToSolution.solution,
      project.actionLabel,
      project.role,
      project.outcome,
      ...project.tags,
      ...project.highlightPills,
      ...project.verifiedMetrics,
      ...project.fullStack,
      ...project.stackGroups.flatMap((g) => [g.category, ...g.items]),
      ...project.architectureHighlights
    );
  }

  for (const cap of CAPABILITIES) {
    strings.push(cap.index, cap.title, ...cap.skills);
  }

  return strings;
}
