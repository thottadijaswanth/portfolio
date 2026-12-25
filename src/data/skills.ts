import { SkillSection } from '../types/portfolio';

export const SKILL_SECTIONS: SkillSection[] = [
  {
    id: 'languages',
    arcaneTitle: 'I. Tongues of Syntax',
    title: 'Programming Languages',
    description:
      'Core languages practiced across algorithmic problem-solving, systems work, data querying, and full-stack software development.',
    sigil: 'quill',
    items: [
      { name: 'Java', note: 'Object-oriented design, DSA & browser-compiled programs (CompileX)' },
      { name: 'Python', note: 'ML/NLP pipelines, data analytics & FastAPI/Flask backends' },
      { name: 'C', note: 'Foundational systems & procedural programming' },
      { name: 'SQL', note: 'Relational querying, normalization & database-backed apps' },
      { name: 'JavaScript', note: 'Interactive web interfaces & full-stack engineering' },
    ],
  },
  {
    id: 'foundations',
    arcaneTitle: 'II. Pillars of Computation',
    title: 'Computer Science Foundations',
    description:
      'Core undergraduate computer science principles supporting efficiency, correctness, concurrency, and distributed communication.',
    sigil: 'compass',
    items: [
      { name: 'Data Structures and Algorithms', note: 'Algorithmic problem solving & complexity analysis' },
      { name: 'Object-Oriented Programming', note: 'Modular class hierarchies & encapsulation' },
      { name: 'Database Management Systems', note: 'Schema integrity, indexing & relational storage' },
      { name: 'Operating Systems', note: 'Processes, scheduling & memory management' },
      { name: 'Computer Networks', note: 'Protocols, HTTP/API transport & networked systems' },
    ],
  },
  {
    id: 'ai',
    arcaneTitle: 'III. Pattern & Inference',
    title: 'AI & Machine Learning',
    description:
      'Applied artificial intelligence, machine learning modeling, and text processing demonstrated across projects and verified training.',
    sigil: 'astrolabe',
    items: [
      { name: 'Artificial Intelligence', note: 'IBM ICE internship & GenAI/prompt engineering workflows' },
      { name: 'Machine Learning', note: 'Scikit-learn modeling & predictive comparisons (DataLens, ResumeIQ)' },
      { name: 'Natural Language Processing', note: 'Resume parsing, skill normalization & semantic matching (ResumeIQ)' },
    ],
  },
  {
    id: 'frameworks',
    arcaneTitle: 'IV. Frameworks & Runtimes',
    title: 'Development Frameworks & Technologies',
    description:
      'Frontend, backend, and cross-platform frameworks powering deployed web, desktop, and mobile applications.',
    sigil: 'anvil',
    items: [
      { name: 'React', note: 'Interactive multi-view web UIs (ResumeIQ, CompileX)' },
      { name: 'Node.js', note: 'JavaScript runtime & modern build pipelines' },
      { name: 'Flask', note: 'Lightweight Python web applications & APIs' },
      { name: 'FastAPI', note: 'High-throughput Python backends (ResumeIQ, DataLens)' },
      { name: 'Flutter', note: 'Cross-platform Android & Windows app architecture (Memoir)' },
      { name: 'TypeScript', note: 'Type-safe browser IDE & state management (CompileX)' },
    ],
  },
  {
    id: 'tools',
    arcaneTitle: 'V. Instruments of the Forge',
    title: 'Developer Tools',
    description:
      'Version control, containerization, and editor environments used to author, test, package, and ship software.',
    sigil: 'anvil',
    items: [
      { name: 'Git', note: 'Branching, history management & collaborative source control' },
      { name: 'GitHub', note: 'Repository hosting, release publishing & CI/CD workflows' },
      { name: 'Docker', note: 'Containerized runtime environments & reproducible builds' },
      { name: 'VS Code', note: 'Primary local code editing & debugging workspace' },
      { name: 'Monaco Editor', note: 'Embedded browser code editor powering CompileX' },
    ],
  },
];
