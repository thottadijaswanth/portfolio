import { SkillSection } from '../types/portfolio';

export const SKILL_SECTIONS: SkillSection[] = [
  {
    id: 'languages',
    arcaneTitle: 'I. Tongues of Syntax',
    title: 'Programming Languages',
    description:
      'Core languages practiced across systems programming, data processing, algorithmic problem-solving, and web engineering.',
    sigil: 'quill',
    items: [
      { name: 'Java', note: 'Core algorithmic problem solving & OOP' },
      { name: 'Python', note: 'ML, NLP, data pipelines & FastAPI/Flask backends' },
      { name: 'C', note: 'Low-level programming & memory fundamentals' },
      { name: 'SQL', note: 'Relational querying & schema design' },
      { name: 'JavaScript', note: 'Interactive browser applications & full-stack web' },
    ],
  },
  {
    id: 'foundations',
    arcaneTitle: 'II. Pillars of Computation',
    title: 'Computer Science Foundations',
    description:
      'Theoretical and architectural principles that govern correctness, efficiency, and reliable system behavior.',
    sigil: 'compass',
    items: [
      { name: 'Data Structures and Algorithms', note: 'Analytical problem solving & efficiency' },
      { name: 'Object-Oriented Programming', note: 'Modular abstraction & clean hierarchies' },
      { name: 'Operating Systems', note: 'Processes, concurrency & memory management' },
      { name: 'Database Management Systems', note: 'Normalization, indexing & integrity' },
    ],
  },
  {
    id: 'ai',
    arcaneTitle: 'III. Pattern & Inference',
    title: 'AI & Related Areas',
    description:
      'Applied machine learning, text analysis, and intelligent automation demonstrated across projects and coursework.',
    sigil: 'astrolabe',
    items: [
      { name: 'Machine Learning', note: 'Applied modeling & scikit-learn workflows' },
      { name: 'Natural Language Processing', note: 'Semantic matching & resume screening' },
      { name: 'Artificial Intelligence', note: 'AI-assisted workflows & prompt engineering' },
    ],
  },
  {
    id: 'tools',
    arcaneTitle: 'IV. Instruments of the Forge',
    title: 'Development & Tools',
    description:
      'Frameworks, runtimes, and engineering tools used to build, containerize, version, and ship software.',
    sigil: 'anvil',
    items: [
      { name: 'React', note: 'Component-driven interfaces (ResumeIQ, CompileX)' },
      { name: 'Node.js', note: 'Server-side JavaScript & build tooling' },
      { name: 'Flask', note: 'Lightweight Python web services' },
      { name: 'Git', note: 'Version control & collaborative workflows' },
      { name: 'Docker', note: 'Containerized environments & reproducible builds' },
    ],
  },
];
