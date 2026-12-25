import { ProjectEntry } from '../types/portfolio';

// ResumeIQ screenshots
import riq1 from '../assets/projects/resumeiq/01-screenshot-2026-12-12-011907.webp';
import riq2 from '../assets/projects/resumeiq/02-screenshot-2026-12-12-011939.webp';
import riq3 from '../assets/projects/resumeiq/03-screenshot-2026-12-12-012139.webp';
import riq4 from '../assets/projects/resumeiq/04-screenshot-2026-12-12-012230.webp';
import riq5 from '../assets/projects/resumeiq/05-screenshot-2026-12-12-012246.webp';
import riq6 from '../assets/projects/resumeiq/06-screenshot-2026-12-12-012300.webp';
import riq7 from '../assets/projects/resumeiq/07-screenshot-2026-12-12-012309.webp';
import riq8 from '../assets/projects/resumeiq/08-screenshot-2026-12-12-012320.webp';

// ResumeCraft screenshots
import rc1 from '../assets/projects/resumecraft/01-screenshot-2026-12-12-012919.webp';
import rc2 from '../assets/projects/resumecraft/02-screenshot-2026-12-12-012925.webp';

// Memoir screenshots
import mem1 from '../assets/projects/memoir/01-screenshot-2026-12-12-010731.webp';
import mem2 from '../assets/projects/memoir/02-screenshot-2026-12-12-010842.webp';
import mem3 from '../assets/projects/memoir/03-screenshot-2026-12-12-011017.webp';
import mem4 from '../assets/projects/memoir/04-screenshot-2026-12-12-011025.webp';
import mem5 from '../assets/projects/memoir/05-screenshot-2026-12-12-011038.webp';
import mem6 from '../assets/projects/memoir/06-screenshot-2026-12-12-011044.webp';
import mem7 from '../assets/projects/memoir/07-screenshot-2026-12-12-011051.webp';
import mem8 from '../assets/projects/memoir/08-screenshot-2026-12-12-011058.webp';
import mem9 from '../assets/projects/memoir/09-screenshot-2026-12-12-011108.webp';

// CompileX screenshots
import cx1 from '../assets/projects/compilex/01-screenshot-2026-12-12-011411.webp';
import cx2 from '../assets/projects/compilex/02-screenshot-2026-12-12-011420.webp';
import cx3 from '../assets/projects/compilex/03-screenshot-2026-12-12-011437.webp';
import cx4 from '../assets/projects/compilex/04-screenshot-2026-12-12-011556.webp';

// DataLens screenshots
import dl1 from '../assets/projects/datalens/01-screenshot-2026-12-12-012426.webp';
import dl2 from '../assets/projects/datalens/02-screenshot-2026-12-12-012520.webp';
import dl3 from '../assets/projects/datalens/03-screenshot-2026-12-12-012525.webp';
import dl4 from '../assets/projects/datalens/04-screenshot-2026-12-12-012531.webp';
import dl5 from '../assets/projects/datalens/05-screenshot-2026-12-12-012543.webp';
import dl6 from '../assets/projects/datalens/06-screenshot-2026-12-12-012554.webp';
import dl7 from '../assets/projects/datalens/07-screenshot-2026-12-12-012600.webp';
import dl8 from '../assets/projects/datalens/08-screenshot-2026-12-12-012613.webp';
import dl9 from '../assets/projects/datalens/09-screenshot-2026-12-12-012618.webp';
import dl10 from '../assets/projects/datalens/10-screenshot-2026-12-12-012623.webp';
import dl11 from '../assets/projects/datalens/11-screenshot-2026-12-12-012715.webp';
import dl12 from '../assets/projects/datalens/12-screenshot-2026-12-12-012722.webp';
import dl13 from '../assets/projects/datalens/13-screenshot-2026-12-12-012729.webp';
import dl14 from '../assets/projects/datalens/14-screenshot-2026-12-12-012735.webp';

// Dotlink screenshots
import dot1 from '../assets/projects/dotlink/01-home-screen.png';
import dot2 from '../assets/projects/dotlink/02-game-screen.png';
import dot3 from '../assets/projects/dotlink/03-level-selection.png';
import dot4 from '../assets/projects/dotlink/04-daily-challenge.png';

/**
 * Centralized project registry.
 * Update liveUrl or githubUrl here without touching any UI components.
 * Unsupplied repository URLs remain `null` until verified URLs are provided.
 */
export const PROJECTS: ProjectEntry[] = [
  {
    id: 'resumeiq',
    roman: 'I',
    name: 'ResumeIQ',
    tagline: 'AI-Powered Bulk Resume Screening & Candidate Matching',
    category: 'AI / NLP · Full-Stack Web',
    overview:
      'An AI-powered resume screening application that analyzes and filters bulk resumes based on a given job description, helping recruiters identify suitable candidates efficiently.',
    problem:
      'Manual screening of large volumes of PDF and DOCX resumes against structured job requirements is slow, inconsistent, and difficult to reproduce.',
    solution:
      'A unified screening workspace combining structured job requisitions, batch resume ingestion, NLP/ML analysis, and database-backed candidate caching so recruiters can rank and inspect applicants against a single job profile.',
    features: [
      'Structured job requisition creation with role, experience, and skill criteria',
      'Bulk PDF and DOCX resume upload and batch screening against a job description',
      'Machine Learning & NLP-assisted candidate ranking and profile inspection',
      'Database integration with cached candidate profiles and normalized skill extraction',
    ],
    stack: ['Python', 'Machine Learning', 'NLP', 'React', 'FastAPI', 'Database Integration'],
    liveUrl: 'https://resumeiq-app.onrender.com/',
    liveLabel: 'Live Demo',
    githubUrl: null,
    portalMotif: 'crystal',
    screenshots: [
      { src: riq1, alt: 'ResumeIQ landing screen for bulk resume screening', caption: 'Landing Workspace — Bulk Resume Screening Overview' },
      { src: riq2, alt: 'ResumeIQ screening workspace preview', caption: 'Multi-Stage Screening Overview' },
      { src: riq3, alt: 'ResumeIQ create structured job requisition form', caption: 'Create Structured Job Requisition' },
      { src: riq4, alt: 'ResumeIQ batch resume upload and ranking screen', caption: 'Batch Resume Upload & Screening Status' },
      { src: riq5, alt: 'ResumeIQ candidate ranking results', caption: 'Candidate Rankings & Filtering' },
      { src: riq6, alt: 'ResumeIQ stored candidate profile with normalized skills', caption: 'Cached Candidate Profile & Normalized Skills' },
      { src: riq7, alt: 'ResumeIQ candidate evaluation details', caption: 'Candidate Inspection View' },
      { src: riq8, alt: 'ResumeIQ screening pipeline view', caption: 'Recruitment Pipeline Overview' },
    ],
  },
  {
    id: 'resumecraft',
    roman: 'II',
    name: 'ResumeCraft',
    tagline: 'Structured Resume Builder with Live Print-Ready Preview',
    category: 'Web Application · Document Generation',
    overview:
      'A resume generation application that allows users to provide personal information through a structured form and generate a clean, print-ready resume using a selected or supplied template.',
    problem:
      'Formatting resumes manually in word processors often breaks margins, spacing, and consistency whenever sections are added or reordered.',
    solution:
      'A split-pane browser workspace pairing guided section forms with a live A4 document preview and one-click PDF export.',
    features: [
      'Guided form sections for personal information, education, experience, projects, achievements, certifications, and skills',
      'Section reordering and visibility controls alongside a live A4 preview',
      'Local browser persistence with sample, reset, and PDF download actions',
    ],
    stack: ['Web Application', 'Form-Driven Generation', 'Live A4 Preview', 'PDF Export'],
    liveUrl: 'https://resumecraft-s4go.onrender.com/',
    liveLabel: 'Live Demo',
    githubUrl: null,
    portalMotif: 'scroll',
    screenshots: [
      { src: rc1, alt: 'ResumeCraft personal information form and live A4 resume preview', caption: 'Personal Details Form & Live A4 Preview' },
      { src: rc2, alt: 'ResumeCraft collapsible sections and full resume preview', caption: 'Reorderable Resume Sections & PDF Export' },
    ],
  },
  {
    id: 'memoir',
    roman: 'III',
    name: 'Memoir',
    tagline: 'Private Cross-Platform Digital Diary & Vault',
    category: 'Desktop & Mobile · Flutter',
    overview:
      'A private digital diary application for creating and managing daily journal entries across Android and Windows with password protection and cloud synchronization.',
    problem:
      'Personal journals require strong privacy guarantees without sacrificing convenient access across devices or risking data loss.',
    solution:
      'A cross-platform Flutter vault featuring password protection, privacy-focused storage, and automatic synchronization through the user’s personal Google Drive.',
    features: [
      'Daily journal entry creation, reflection views, and calendar navigation',
      'Password-protected vault with auto-lock and platform unlock support',
      'Automatic cloud synchronization via Google Drive API',
      'Privacy-focused storage with encrypted backup export and restore',
    ],
    stack: ['Flutter', 'Dart', 'Google Drive API', 'Android', 'Windows'],
    liveUrl: 'https://github.com/thottadijaswanth/Memoir/releases/tag/v2.0.0',
    liveLabel: 'Download Release (v2.0.0)',
    githubUrl: null,
    portalMotif: 'vault',
    screenshots: [
      { src: mem1, alt: 'Memoir home dashboard showing recent reflections', caption: 'Home Sanctuary & Recent Reflections' },
      { src: mem2, alt: 'Memoir Windows Hello unlock prompt', caption: 'Vault Security & Windows Hello Unlock' },
      { src: mem3, alt: 'Memoir clean home view with Drive sync indicator', caption: 'Encrypted Local & Personal Drive Sync' },
      { src: mem4, alt: 'Memoir journal entry editor', caption: 'Daily Journal Entry Workspace' },
      { src: mem5, alt: 'Memoir entries list view', caption: 'Chronological Entries Archive' },
      { src: mem6, alt: 'Memoir calendar view', caption: 'Calendar View & Reflection Dates' },
      { src: mem7, alt: 'Memoir appearance and security settings', caption: 'Appearance, Typography & Auto-Lock Settings' },
      { src: mem8, alt: 'Memoir Google Drive sync and encrypted backup controls', caption: 'Google Drive Sync & Encrypted Backup (v2.0.0)' },
      { src: mem9, alt: 'Memoir additional journal view', caption: 'Vault Management & Preferences' },
    ],
  },
  {
    id: 'compilex',
    roman: 'IV',
    name: 'CompileX',
    tagline: 'Multi-Language Browser-Based IDE & Test Runner',
    category: 'Developer Tooling · Browser IDE',
    overview:
      'A browser-based IDE that enables users to write, execute, and test programs in multiple programming languages directly in the browser with local persistence.',
    problem:
      'Switching between local toolchains for C, C++, Java, and Python—or verifying multiple stdin/stdout test cases quickly—adds friction during coding practice.',
    solution:
      'A responsive browser IDE built on React, TypeScript, Vite, Monaco Editor, and IndexedDB/Dexie with multi-file workspaces, isolated execution, interactive terminal output, and batch test-case verification.',
    features: [
      'Monaco Editor workspace with multi-file tabs, theme, font size, and tab-size configuration',
      'Program execution and interactive workspace terminal in the browser',
      'Multi-test-case runner comparing expected and actual outputs',
      'Multi-project file management, ZIP import/export, and automatic local persistence via IndexedDB/Dexie',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Monaco Editor', 'IndexedDB', 'Dexie'],
    languages: ['C', 'C++', 'Java', 'Python'],
    liveUrl: 'https://compilex.codeeditor.workers.dev/',
    liveLabel: 'Live Demo',
    githubUrl: null,
    portalMotif: 'forge',
    screenshots: [
      { src: cx1, alt: 'CompileX editor with workspace settings modal open', caption: 'Monaco Editor & Workspace Configuration' },
      { src: cx2, alt: 'CompileX project explorer and Java code editor', caption: 'Multi-File Workspace & ZIP Import/Export' },
      { src: cx3, alt: 'CompileX test cases runner panel', caption: 'Multi-Test Case Runner (Input vs. Expected Output)' },
      { src: cx4, alt: 'CompileX interactive terminal compiling and running Java', caption: 'Interactive Workspace Terminal Execution' },
    ],
  },
  {
    id: 'datalens',
    roman: 'V',
    name: 'DataLens',
    tagline: 'No-Code Data Cleaning, Analytics & Reporting Platform',
    category: 'Data Science · FastAPI & Python',
    overview:
      'A data analytics platform that allows users to upload CSV and Excel files, clean and process datasets, handle missing values and noisy data, and generate meaningful visualizations without requiring programming knowledge.',
    problem:
      'Inspecting raw datasets, diagnosing missing values or outliers, comparing statistical charts, and exporting reports typically requires writing custom scripts.',
    solution:
      'A guided FastAPI-backed analytics platform powered by Pandas, NumPy, SciPy, Statsmodels, Scikit-learn, and ReportLab—offering transparent data quality scoring, undoable cleaning steps, visual charting, and optional predictive modeling.',
    features: [
      'CSV and Excel dataset upload with automated schema and column profiling',
      'Transparent data quality scoring, outlier detection (IQR), and reversible cleaning operations',
      'Automated and custom statistical visualizations including histograms, box plots, and breakdowns',
      'Optional predictive modeling comparison with evaluation metrics and ReportLab report export',
    ],
    stack: ['Python', 'FastAPI', 'Pandas', 'NumPy', 'SciPy', 'Statsmodels', 'Scikit-learn', 'ReportLab'],
    liveUrl: 'https://datalens-y9zm.onrender.com/',
    liveLabel: 'Live Demo',
    githubUrl: null,
    portalMotif: 'prism',
    screenshots: [
      { src: dl1, alt: 'DataLens overview workspace', caption: 'Analytics Workspace Overview' },
      { src: dl2, alt: 'DataLens dataset upload and profiling', caption: 'Dataset Upload & Schema Profiling' },
      { src: dl3, alt: 'DataLens dataset management', caption: 'Managed Datasets Library' },
      { src: dl4, alt: 'DataLens column inspection', caption: 'Column Diagnostics & Summary' },
      { src: dl5, alt: 'DataLens transparent data quality score and cleaning actions', caption: 'Transparent Data Quality Score & Cleaning Preview' },
      { src: dl6, alt: 'DataLens outlier detection using IQR method', caption: 'Statistical Outlier Detection (IQR Method)' },
      { src: dl7, alt: 'DataLens histograms, box plots, and donut charts', caption: 'Statistical Distributions & Visual Charts' },
      { src: dl8, alt: 'DataLens correlation and exploratory charts', caption: 'Exploratory Chart Suite' },
      { src: dl9, alt: 'DataLens visual insights view', caption: 'Plain-Language Analytical Insights' },
      { src: dl10, alt: 'DataLens dataset visualization breakdown', caption: 'Categorical & Numeric Breakdowns' },
      { src: dl11, alt: 'DataLens predictive modeling configuration', caption: 'Leakage-Safe Predictive Modeling Setup' },
      { src: dl12, alt: 'DataLens model evaluation comparison and confusion matrix', caption: 'Model Evaluation Comparison & Feature Importance' },
      { src: dl13, alt: 'DataLens report generation view', caption: 'Analytical Report Generation' },
      { src: dl14, alt: 'DataLens platform settings and FastAPI diagnostics', caption: 'Platform Settings & Operating Modes' },
    ],
  },
  {
    id: 'dotlink',
    roman: 'VI',
    name: 'DOTLINK',
    tagline: 'An Endless Offline Logic Puzzle Experience',
    category: 'Mobile Development · Game Engineering · Algorithm Design',
    status: 'In Development',
    overview:
      'An offline-first Android puzzle game powered by procedural generation, intelligent puzzle validation, and deterministic level creation. Designed to deliver 10,000+ playable challenges with continuous progression while maintaining a lightweight mobile experience.',
    problem:
      'Storing thousands of manually crafted grid puzzles bloats mobile bundles, risks duplicate boards or unsolvable layouts, and disrupts offline replayability when progression or daily modes rely on remote servers.',
    solution:
      'Combines Mulberry32 deterministic seeding, Backbite Hamiltonian and Multi-Seed Warnsdorff partitioning, canonical 64-bit layout fingerprinting, and an MRV constraint-pruning backtracking solver inside a custom Flutter CustomPainter board persisted locally via SharedPreferences.',
    highlights: [
      '10,000+ Procedurally Generated Levels',
      'Intelligent Puzzle Validation',
      'Deterministic Level Generation',
      'Offline-First Mobile Architecture',
    ],
    features: [
      'Procedural level generation supporting 10,000+ Classic levels and dynamic Endless levels (10,001+) using deterministic Mulberry32 seeds and duplicate fingerprint filtering',
      'Intelligent MRV backtracking puzzle solver validating solvability, orthogonal path non-intersection, and grid coverage constraints',
      'Adaptive progressive difficulty curves scaling grid dimensions and path complexity from Beginner to Endless tiers',
      '100% offline-first experience with SharedPreferences progress persistence, local audio feedback, and date-seeded Daily Challenge & Time Trial modes',
      'Smooth touch-based orthogonal path drawing on CustomPainter with retracing, undo history, and instant restart controls',
      'Locally managed 5/5 Daily Hint system resetting at local midnight with zero backend or account requirements',
    ],
    stack: [
      'Flutter',
      'Dart',
      'CustomPainter',
      'Flutter AnimationController',
      'Android SDK',
      'Procedural Generation',
      'Backtracking Algorithms',
      'Constraint Solving',
      'Local Storage',
      'Git',
      'GitHub',
    ],
    liveUrl: null,
    apkUrl: 'https://github.com/thottadijaswanth/dotlink/releases/tag/v1.0.0',
    apkLabel: 'Download APK (v1.0.0)',
    githubUrl: 'https://github.com/thottadijaswanth/dotlink',
    portalMotif: 'constellation',
    screenshots: [
      { src: dot1, alt: 'Dotlink mobile home screen showing current level progress and modes', caption: 'Home Screen — Progress, Daily Challenge & Endless Modes' },
      { src: dot2, alt: 'Dotlink 5x5 gameplay board connecting matching colored dots', caption: 'Gameplay Board — Orthogonal CustomPainter Path Drawing' },
      { src: dot3, alt: 'Dotlink level selection packs organized by progressive difficulty tiers', caption: 'Progressive Level Packs — 10,000+ Procedural Tiers' },
      { src: dot4, alt: 'Dotlink deterministic daily challenge screen showing 7x7 grid and seed number', caption: 'Offline Daily Challenge — Deterministic Date Seed & Streak' },
    ],
  },
];
