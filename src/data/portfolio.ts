export interface ProjectPlate {
  src: string;
  caption: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  status?: string;
  layoutVariant: 'resumeiq' | 'datalens' | 'compilex' | 'memoir' | 'resumecraft' | 'dotlink';
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  supportedLanguages?: string[];
  highlights?: string[];
  liveUrl?: string;
  githubUrl?: string;
  releaseUrl?: string;
  releaseLabel?: string;
  plates: ProjectPlate[];
}

export type CertificateCategory =
  | 'All'
  | 'Hackathons'
  | 'Internships'
  | 'Certifications'
  | 'Academic Merit'
  | 'Other';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertificateCategory, 'All'>;
  badge: string;
  description: string;
  image: string;
  isPortrait?: boolean;
  pdfUrl?: string;
  verifyUrl?: string;
  details: { label: string; value: string }[];
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: { name: string; context: string }[];
}

export const PROFILE = {
  name: 'Thottadi Jaswanth',
  firstName: 'Thottadi',
  lastName: 'Jaswanth',
  initials: 'TJ',
  role: 'Software Developer & Problem Solver',
  tagline: 'Learn. Architect. Ship. Iterate.',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  shortLocation: 'Visakhapatnam, IN',
  availability: 'B.Tech CSE · Class of 2028',
  email: 'jaswanththottadi@gmail.com',
  phone: '+91 8498883196',
  phoneHref: 'tel:+918498883196',
  resumeUrl: '/Thottadi_Jaswanth_Resume.pdf',
  portrait: '/images/jaswanth-portrait.webp',
  summary:
    'Computer Science undergraduate crafting practical full-stack software, AI-assisted systems, cross-platform applications, and browser-based developer tools — grounded in strong DSA and core systems fundamentals.',
  aboutLead:
    'I approach engineering from first principles: clarify the bottleneck, design a clean architecture, ship reliable software, and refine every edge case.',
  aboutBody:
    'With a Diploma in Computer Engineering (96%) and an ongoing B.Tech in CSE at ANITS (9.2 CGPA), my work spans multi-language browser IDEs, NLP-powered recruitment pipelines, no-code analytics platforms, encrypted cross-platform vaults, and procedural offline mobile games. Outside product building, I stay sharp through competitive programming and hackathons.',
  socials: {
    github: 'https://github.com/thottadijaswanth',
    githubHandle: 'thottadijaswanth',
    linkedin: 'https://www.linkedin.com/in/jaswanth-thottadi/',
    linkedinHandle: 'jaswanth-thottadi',
    leetcode: 'https://leetcode.com/u/vdOziJsqrH/',
    leetcodeHandle: 'vdOziJsqrH',
    geeksforgeeks: 'https://www.geeksforgeeks.org/profile/sleepyshirrr7',
    gfgHandle: 'sleepyshirrr7',
  },
  metrics: [
    { value: '9.2', label: 'B.Tech CGPA', sub: 'ANITS · CSE' },
    { value: '450+', label: 'DSA Problems', sub: 'LeetCode & GFG' },
    { value: '₹1.5L', label: 'Hackathon Prize', sub: 'Talent AP 2nd Place' },
    { value: '14', label: 'Verified Records', sub: 'Awards & Credentials' },
  ],
};

export const EXPERIENCE = [
  {
    period: 'May 2026 — Jul 2026',
    role: 'AI & Machine Learning Intern',
    organization: 'IBM Innovation Centre for Education (IBM ICE) & Q2D',
    meta: 'PEARL Program · CSE – UG Level 1',
    location: 'Remote',
    summary:
      'Completed the UG Level 1 internship focused on practical exposure, industry-aligned foundations, and hands-on learning in Artificial Intelligence & Machine Learning. Certificate No. IBMP3602.',
  },
  {
    period: 'Nov 2024 — May 2025',
    role: 'Industrial Trainee',
    organization: 'HMI Engineering Services',
    meta: 'ISO 9001:2015 Certified',
    location: 'Dwarakanagar, Visakhapatnam',
    summary:
      'Completed six-month industrial training on "Secure Deduplication of Encrypted Data in Cloud" during Diploma in Computer Engineering.',
  },
];

export const EDUCATION = [
  {
    period: '2025 — 2028',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    institution: 'Anil Neerukonda Institute of Technology and Sciences (ANITS)',
    location: 'Visakhapatnam, Andhra Pradesh',
    score: 'CGPA: 9.2 / 10',
    highlight: 'Currently pursuing · Active in IIC & Analytics Club',
  },
  {
    period: '2022 — 2025',
    degree: 'Diploma in Computer Engineering',
    institution: 'Government Polytechnic, Anakapalli',
    location: 'Anakapalli, Andhra Pradesh',
    score: '96%',
    highlight: 'First Place in Academics across 1st, 2nd (3rd Sem) & 3rd Year',
  },
  {
    period: '2021 — 2022',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Sri Haragopal School',
    location: 'Visakhapatnam, Andhra Pradesh',
    score: '96%',
    highlight: 'Strong quantitative & scientific foundation',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    subtitle: 'Algorithmic problem solving, systems fundamentals, data pipelines, and web applications.',
    items: [
      { name: 'Java', context: 'Primary DSA language, OOP design & CompileX execution' },
      { name: 'C++', context: 'Competitive programming, algorithms & browser IDE support' },
      { name: 'C', context: 'Procedural systems programming & core CS coursework' },
      { name: 'Python', context: 'FastAPI/Flask APIs, ML/NLP pipelines & DataLens analytics' },
      { name: 'TypeScript', context: 'Type-safe React interfaces & CompileX workspace state' },
      { name: 'JavaScript', context: 'Interactive web applications & frontend tooling' },
      { name: 'SQL', context: 'Relational modeling, querying & database-backed systems' },
      { name: 'Dart', context: 'Cross-platform mobile & desktop engineering (Memoir, DotLink)' },
    ],
  },
  {
    id: 'core-cs',
    index: '02',
    title: 'Core Computer Science',
    subtitle: 'Theoretical foundations that guide correctness, efficiency, and maintainable design.',
    items: [
      { name: 'Data Structures & Algorithms', context: '450+ solved problems across LeetCode & GeeksforGeeks' },
      { name: 'Object-Oriented Programming', context: 'Modular architecture, abstraction & clean interfaces' },
      { name: 'Database Management Systems', context: 'Schema integrity, indexing, PostgreSQL, SQLite & IndexedDB' },
      { name: 'Operating Systems', context: 'Processes, concurrency, scheduling & memory management' },
      { name: 'Computer Networks', context: 'HTTP/REST transport, protocols & networked architectures' },
      { name: 'Constraint & Backtracking Algorithms', context: 'MRV solver & procedural generation in DotLink' },
    ],
  },
  {
    id: 'development',
    index: '03',
    title: 'Development Technologies',
    subtitle: 'Frameworks and scientific libraries powering production web, desktop, and mobile builds.',
    items: [
      { name: 'React', context: 'Multi-view web interfaces (ResumeIQ, CompileX, ResumeCraft)' },
      { name: 'Next.js', context: 'App Router architecture inside ResumeIQ' },
      { name: 'FastAPI', context: 'High-throughput Python backends (ResumeIQ, DataLens)' },
      { name: 'Flask', context: 'Lightweight Python APIs & web services' },
      { name: 'Node.js', context: 'JavaScript runtime & modern Vite build pipelines' },
      { name: 'Flutter', context: 'Android & Windows applications (Memoir, DotLink)' },
      { name: 'Machine Learning & NLP', context: 'Semantic matching, skill extraction & predictive pipelines' },
      { name: 'Pandas · NumPy · SciPy · Scikit-learn', context: 'Statistical profiling, cleaning & ML modeling (DataLens)' },
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Tools & Platforms',
    subtitle: 'Source control, containerized delivery, editors, and cloud APIs.',
    items: [
      { name: 'Git & GitHub', context: 'Version control, releases & collaborative workflows' },
      { name: 'Docker', context: 'Reproducible containerized environments' },
      { name: 'Monaco Editor', context: 'Embedded code editor engine powering CompileX' },
      { name: 'IndexedDB / Dexie', context: 'Zero-backend local browser persistence' },
      { name: 'PostgreSQL / pgvector', context: 'Structured storage & vector embeddings (ResumeIQ)' },
      { name: 'Google Drive API', context: 'Encrypted personal cloud synchronization (Memoir)' },
      { name: 'ReportLab & Statsmodels', context: 'Automated PDF analytics reporting (DataLens)' },
      { name: 'VS Code', context: 'Primary local editing & debugging environment' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resumeiq',
    index: '01',
    name: 'ResumeIQ',
    tagline: 'AI-Powered Bulk Resume Screening & Candidate Matching',
    category: 'AI / NLP · Full-Stack Web',
    year: '2026',
    layoutVariant: 'resumeiq',
    summary:
      'An AI-powered recruitment screening platform that parses, filters, and ranks hundreds of PDF and DOCX resumes against structured job requisitions using deterministic filtering, semantic embeddings, and modular AI reranking.',
    problem:
      'Manually reviewing large pools of PDF and DOCX resumes against detailed hiring criteria is slow, inconsistent, and difficult to reproduce across recruiters.',
    solution:
      'Built a unified screening workspace pairing FastAPI + Pydantic V2, PostgreSQL + pgvector, and a Next.js / React frontend with cached candidate profiles, skill normalization, and pluggable local (Ollama) or online AI reranking.',
    features: [
      'Structured job requisition builder with required/preferred skills, experience, and work-mode criteria',
      'Batch upload for 1 to 1,000+ PDF/DOCX resumes with content-hash caching and chunked processing',
      'Deterministic scoring combined with semantic vector matching and targeted Top-K AI reranking',
      'Kanban application tracking pipeline (Saved → Applied → Interview → Offer → Rejected)',
    ],
    stack: ['Python', 'FastAPI', 'React', 'Next.js', 'PostgreSQL + pgvector', 'PyMuPDF', 'NLP / ML'],
    liveUrl: 'https://resumeiq-app.onrender.com/',
    plates: [
      {
        src: '/projects/resumeiq/01-landing.webp',
        label: 'Overview',
        caption: 'Landing workspace introducing batch PDF/DOCX screening and deterministic scoring.',
      },
      {
        src: '/projects/resumeiq/04-rankings.webp',
        label: 'Rankings',
        caption: 'Candidate ranking table with skill matching, filters, classification badges, and architecture footer.',
      },
      {
        src: '/projects/resumeiq/06-dashboard.webp',
        label: 'Dashboard',
        caption: 'Recruitment screening dashboard tracking resumes, AI engine mode, and pipeline status.',
      },
      {
        src: '/projects/resumeiq/02-create-job.webp',
        label: 'Requisitions',
        caption: 'Structured job requisition creation with required/preferred skills and experience thresholds.',
      },
      {
        src: '/projects/resumeiq/03-bulk-upload.webp',
        label: 'Batch Upload',
        caption: 'Bulk resume ingestion interface with chunking and cache reuse indicators.',
      },
      {
        src: '/projects/resumeiq/05-pipeline.webp',
        label: 'Pipeline',
        caption: 'Kanban-style application tracker managing candidate progression across hiring stages.',
      },
    ],
  },
  {
    id: 'datalens',
    index: '02',
    name: 'DataLens',
    tagline: 'No-Code Data Cleaning, Statistical Analytics & ML Platform',
    category: 'Data Science · FastAPI & Python',
    year: '2026',
    layoutVariant: 'datalens',
    summary:
      'A guided data analytics workspace allowing users to upload CSV or Excel datasets, audit quality scores, execute reversible IQR outlier cleaning, explore interactive statistical charts, and compare leakage-safe ML models without writing code.',
    problem:
      'Profiling raw spreadsheets, diagnosing missing values or outliers, building statistical plots, and evaluating baseline ML models usually requires repetitive Python scripts.',
    solution:
      'Engineered a FastAPI-powered analytics engine integrating Pandas, NumPy, SciPy, Statsmodels, Scikit-learn, and ReportLab with dual Automatic and Expert operating modes and full undo/redo safety.',
    features: [
      'Weighted Data Quality Score breaking down completeness, uniqueness, type consistency, and anomaly rates',
      'Statistically flagged IQR outlier detection with preview, apply, reject, and undo/redo history',
      'Pearson correlation heatmaps, scatter plots, histograms, box plots, and category breakdowns',
      'Leakage-safe Scikit-learn modeling comparing classifiers with holdout metrics, confusion matrix & feature importance',
    ],
    stack: ['Python', 'FastAPI', 'Pandas', 'NumPy', 'SciPy', 'Statsmodels', 'Scikit-learn', 'ReportLab'],
    liveUrl: 'https://datalens-y9zm.onrender.com/',
    plates: [
      {
        src: '/projects/datalens/02-quality-score.webp',
        label: 'Quality Audit',
        caption: 'Transparent 99.5/100 weighted Data Quality Score with before-vs-after comparison.',
      },
      {
        src: '/projects/datalens/05-correlation.webp',
        label: 'Correlation',
        caption: 'Pairwise Pearson r correlation heatmap and custom chart builder.',
      },
      {
        src: '/projects/datalens/09-ml-evaluation.webp',
        label: 'ML Evaluation',
        caption: 'Holdout model evaluation comparing Decision Tree, Logistic Regression, Random Forest, and KNN.',
      },
      {
        src: '/projects/datalens/07-charts-box-donut.webp',
        label: 'Distributions',
        caption: 'Frequency histograms, box-plot summaries with quartiles, and categorical donut breakdowns.',
      },
      {
        src: '/projects/datalens/08-ml-config.webp',
        label: 'ML Studio',
        caption: 'Expert cross-validation configuration, feature selection, and leakage-safe pipeline notes.',
      },
      {
        src: '/projects/datalens/01-overview.webp',
        label: 'Overview',
        caption: 'Analytics platform overview with Auto/Expert mode toggle and workflow readiness.',
      },
      {
        src: '/projects/datalens/04-outliers.webp',
        label: 'Outliers',
        caption: 'IQR statistical outlier diagnostics flagging extreme observations without auto-deletion.',
      },
      {
        src: '/projects/datalens/03-cleaning-actions.webp',
        label: 'Cleaning',
        caption: 'Recommended reversible cleaning actions with expected impact explanations.',
      },
      {
        src: '/projects/datalens/06-charts-scatter.webp',
        label: 'Scatter & Bar',
        caption: 'Interactive scatter correlation plots, grouped bar averages, and histograms.',
      },
      {
        src: '/projects/datalens/10-settings.webp',
        label: 'Settings',
        caption: 'Dual light/dark theme controls, Automatic vs. Expert modes, and backend diagnostics.',
      },
    ],
  },
  {
    id: 'compilex',
    index: '03',
    name: 'CompileX',
    tagline: 'Multi-Language Browser-Based IDE & Test Runner',
    category: 'Developer Tooling · Browser IDE',
    year: '2026',
    layoutVariant: 'compilex',
    summary:
      'A responsive browser IDE that lets developers write, execute, and validate C, C++, Java, and Python programs inside isolated browser environments — complete with multi-file project trees, ZIP import/export, interactive terminal, and batch test cases.',
    problem:
      'Switching local toolchains across C, C++, Java, and Python—or verifying multiple stdin/stdout cases quickly—creates unnecessary friction during coding practice.',
    solution:
      'Built an instant browser IDE combining React, TypeScript, Vite, Monaco Editor, and IndexedDB/Dexie local persistence with multi-tab editing, an interactive terminal, and side-by-side test-case verification.',
    features: [
      'Monaco Editor workspace supporting C, C++, Java, and Python with configurable theme, font, and tab size',
      'Interactive workspace terminal compiling and executing Java/multi-language code right in the browser',
      'Multi-test-case runner comparing stdin inputs against expected and actual outputs',
      'Multi-project file management, ZIP archive import/export, and automatic IndexedDB persistence',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Monaco Editor', 'IndexedDB / Dexie'],
    supportedLanguages: ['C', 'C++', 'Java', 'Python'],
    liveUrl: 'https://compilex.codeeditor.workers.dev/',
    plates: [
      {
        src: '/projects/compilex/03-terminal.webp',
        label: 'Terminal',
        caption: 'Interactive workspace terminal compiling and executing Java directly in the browser.',
      },
      {
        src: '/projects/compilex/02-test-cases.webp',
        label: 'Test Runner',
        caption: 'Multi-test-case runner displaying stdin cases alongside expected vs. actual output panels.',
      },
      {
        src: '/projects/compilex/01-editor.webp',
        label: 'Editor',
        caption: 'Monaco Editor workspace with multi-project management and ZIP import/export.',
      },
      {
        src: '/projects/compilex/04-settings.webp',
        label: 'Preferences',
        caption: 'Workspace settings for theme, font size, tab spacing, word wrap, and minimap.',
      },
    ],
  },
  {
    id: 'memoir',
    index: '04',
    name: 'Memoir',
    tagline: 'Private Cross-Platform Digital Diary & Encrypted Vault',
    category: 'Desktop & Mobile · Flutter',
    year: '2026',
    layoutVariant: 'memoir',
    summary:
      'A serene, privacy-first digital diary for Android and Windows built with Flutter. Features password protection, Windows Hello biometric unlock, auto-locking vault security, encrypted backups, and automatic sync via personal Google Drive.',
    problem:
      'Personal journals deserve strong local privacy without risking data loss or sacrificing effortless access across desktop and mobile devices.',
    solution:
      'Designed an encrypted cross-platform Flutter vault pairing calm serif editorial typography with biometric unlocking, calendar/goal reflections, and zero-intermediary Google Drive synchronization.',
    features: [
      'Calm distraction-free journal editor with moods, tags, categories, and serif typography toggle',
      'Password-protected vault with configurable auto-lock and native Windows Hello biometric unlock',
      'Automatic cloud synchronization and encrypted backup export/restore via Google Drive API',
      'Calendar timeline view for tracking diary entries, upcoming occasions, and active goals',
    ],
    stack: ['Flutter', 'Dart', 'Google Drive API', 'Android', 'Windows'],
    releaseUrl: 'https://github.com/thottadijaswanth/Memoir/releases/tag/v2.0.0',
    releaseLabel: 'Release v2.0.0',
    githubUrl: 'https://github.com/thottadijaswanth/Memoir',
    plates: [
      {
        src: '/projects/memoir/01-home.webp',
        label: 'Sanctuary Home',
        caption: 'Home sanctuary displaying recent reflections, upcoming occasions, and active goals.',
      },
      {
        src: '/projects/memoir/02-editor.webp',
        label: 'Journal Editor',
        caption: 'Distraction-free daily writing workspace with mood selector, tags, and rich formatting bar.',
      },
      {
        src: '/projects/memoir/03-biometric-unlock.webp',
        label: 'Biometric Lock',
        caption: 'Native Windows Hello fingerprint unlock securing the local encrypted vault.',
      },
      {
        src: '/projects/memoir/05-calendar.webp',
        label: 'Calendar',
        caption: 'Month and agenda calendar organizing diary entries, occasions, and goal milestones.',
      },
      {
        src: '/projects/memoir/04-entries.webp',
        label: 'Archive',
        caption: 'Searchable chronological archive filtered by Diary, Occasions, Goals, and Reflections.',
      },
      {
        src: '/projects/memoir/06-settings.webp',
        label: 'Preferences',
        caption: 'Appearance controls, journal font sizing, Lora serif toggle, and auto-lock settings.',
      },
      {
        src: '/projects/memoir/07-password.webp',
        label: 'Vault Security',
        caption: 'Password change flow preserving active recovery keys without re-encrypting entries.',
      },
    ],
  },
  {
    id: 'resumecraft',
    index: '05',
    name: 'ResumeCraft',
    tagline: 'Structured Resume Builder with Live Print-Ready A4 Preview',
    category: 'Web Application · Document Generation',
    year: '2026',
    layoutVariant: 'resumecraft',
    summary:
      'A focused browser-based resume builder pairing guided, reorderable form sections with an instant A4 document preview and one-click PDF export — keeping all user data strictly local in the browser.',
    problem:
      'Editing resumes manually in word processors routinely breaks spacing, margins, and alignment whenever bullets or sections are reordered.',
    solution:
      'Built a clean split-pane workspace with live A4 preview rendering, toggleable/reorderable sections, sample presets, local persistence, and crisp single-click PDF export.',
    features: [
      'Structured inputs for contact details, social/coding links, education, experience, projects & certifications',
      'Drag-free arrow reordering and eye-icon visibility toggles for optional sections',
      'Live A4 print-ready preview with zoom controls and instant PDF download',
      'Privacy-focused architecture storing resume data locally in the browser',
    ],
    stack: ['React', 'Web Application', 'Live A4 Preview', 'Local Persistence', 'PDF Export'],
    liveUrl: 'https://resumecraft-s4go.onrender.com/',
    plates: [
      {
        src: '/projects/resumecraft/01-editor-preview.webp',
        label: 'Live Preview',
        caption: 'Split-pane personal details form synchronized with a real-time A4 resume preview.',
      },
      {
        src: '/projects/resumecraft/02-sections-export.webp',
        label: 'Sections & PDF',
        caption: 'Reorderable section controls with visibility toggles and one-click PDF export.',
      },
    ],
  },
  {
    id: 'dotlink',
    index: '06',
    name: 'DotLink',
    tagline: 'Endless Offline Logic Puzzle Game · Procedural Generation',
    category: 'Mobile Development · Algorithms',
    year: '2026',
    status: 'In Development',
    layoutVariant: 'dotlink',
    summary:
      'An offline-first Android puzzle game powered by deterministic procedural generation, canonical layout fingerprinting, and an MRV constraint-pruning backtracking solver — engineered to deliver 10,000+ unique levels without bloating the app bundle.',
    problem:
      'Bundling thousands of handcrafted grid puzzles inflates mobile installs, risks duplicate or unsolvable boards, and breaks offline replayability when daily modes depend on remote servers.',
    solution:
      'Combined Mulberry32 deterministic seeding, Backbite Hamiltonian and Multi-Seed Warnsdorff partitioning, 64-bit layout fingerprinting, and an MRV backtracking solver inside a custom Flutter CustomPainter board.',
    features: [
      'Procedural generation supporting 10,000+ Classic levels and dynamic Endless levels (10,001+)',
      'MRV backtracking solver validating solvability, non-intersection, and full grid coverage',
      'Adaptive difficulty scaling from Beginner grids up to Endless procedural tiers',
      '100% offline-first with SharedPreferences persistence, date-seeded Daily Challenge & 5/5 hint system',
    ],
    highlights: ['10,000+ Levels', 'Mulberry32 Seeding', 'MRV Solver', '100% Offline'],
    stack: ['Flutter', 'Dart', 'CustomPainter', 'Backtracking', 'Procedural Gen', 'Android SDK'],
    githubUrl: 'https://github.com/thottadijaswanth/dotlink',
    releaseUrl: 'https://github.com/thottadijaswanth/dotlink/releases/tag/v1.0.0',
    releaseLabel: 'APK v1.0.0',
    plates: [
      {
        src: '/projects/dotlink/01-home.webp',
        label: 'Home',
        caption: 'Home screen showing current level, completed count, stars, Daily Challenge, Endless, and Time Trial modes.',
      },
      {
        src: '/projects/dotlink/02-gameplay.webp',
        label: 'Gameplay',
        caption: 'CustomPainter orthogonal path-drawing board with live pair count, coverage percentage, undo, and hints.',
      },
      {
        src: '/projects/dotlink/03-levels.webp',
        label: 'Level Packs',
        caption: 'Progressive level packs scaling from Beginner (1–100) through Easy, Normal, and 10,000+ procedural tiers.',
      },
      {
        src: '/projects/dotlink/04-daily.webp',
        label: 'Daily Challenge',
        caption: 'Deterministic date-seeded offline Daily Challenge with 7-day streak tracking and bonus stars.',
      },
    ],
  },
];

export const ACHIEVEMENTS_HIGHLIGHTS = [
  {
    index: '01',
    eyebrow: 'Hackathon · October 2026',
    title: 'Talent AP Mega Hackathon — Second Prize',
    metric: '₹1,50,000',
    metricLabel: 'Cash Prize',
    description:
      'Secured Second Prize at the Talent AP Mega Hackathon 2026 hosted by ANITS (Autonomous), Visakhapatnam and sponsored by MEIL, recognized for innovation, creativity, and technical execution.',
    certificateId: 'mega-hackathon',
  },
  {
    index: '02',
    eyebrow: 'National Certification · Jul–Oct 2026',
    title: 'NPTEL Introduction to IoT — Elite Topper',
    metric: 'Top 2%',
    metricLabel: '94% Consolidated Score',
    description:
      'Ranked among the top 2% of 82,864 registered candidates in the 12-week IIT Kharagpur course (24.6/25 assignments · 69/75 proctored exam · 4 recommended credits).',
    certificateId: 'nptel-iot',
  },
  {
    index: '03',
    eyebrow: 'Hackathon · September 2026',
    title: 'Smart India Hackathon (INNOVEX-26) — Top Performer',
    metric: 'Shortlisted',
    metricLabel: 'Team Sanctum · SIH26117',
    description:
      'Recognized as a Top Performer and shortlisted in ANITS’s college-level internal hackathon for Smart India Hackathon 2026, organized by the Institution’s Innovation Council (IIC).',
    certificateId: 'sih-innovex-26',
  },
];

export const COMPETITIVE_PROGRAMMING = [
  {
    platform: 'LeetCode',
    count: 250,
    suffix: '+',
    label: 'Problems Solved',
    handle: 'vdOziJsqrH',
    url: 'https://leetcode.com/u/vdOziJsqrH/',
    focus: 'Arrays, Trees, Graphs, Dynamic Programming & Algorithmic Patterns',
  },
  {
    platform: 'GeeksforGeeks',
    count: 200,
    suffix: '+',
    label: 'Problems Solved',
    handle: 'sleepyshirrr7',
    url: 'https://www.geeksforgeeks.org/profile/sleepyshirrr7',
    focus: 'Core Data Structures, Java/C++ Practice & Problem Solving',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'mega-hackathon',
    title: 'Talent AP Mega Hackathon — Second Prize',
    issuer: 'Talent AP · ANITS · MEIL',
    date: '30–31 Oct 2026',
    category: 'Hackathons',
    badge: '2nd Prize · ₹1.5L',
    description:
      'Secured Second Prize and a ₹1,50,000 cash prize at the Talent AP Mega Hackathon 2026 hosted at ANITS (Autonomous), Visakhapatnam.',
    image: '/certificates/mega-hackathon.webp',
    featured: true,
    details: [
      { label: 'Placement', value: 'Second Prize (₹1,50,000 Cash Prize)' },
      { label: 'Dates', value: '30th–31st October 2026' },
      { label: 'Venue', value: 'ANITS (Autonomous), Visakhapatnam' },
      { label: 'Sponsor', value: 'MEIL · Organized by Talent AP' },
    ],
  },
  {
    id: 'nptel-iot',
    title: 'NPTEL — Introduction to Internet of Things',
    issuer: 'IIT Kharagpur · MoE, Govt. of India',
    date: 'Jul–Oct 2026',
    category: 'Certifications',
    badge: 'Elite · Top 2% · 94%',
    description:
      'Completed the 12-week IIT Kharagpur NPTEL course with a consolidated score of 94%, ranking in the Top 2% among 82,864 registered candidates.',
    image: '/certificates/nptel-iot.webp',
    pdfUrl: '/certificates/pdf/nptel-iot.pdf',
    featured: true,
    details: [
      { label: 'Consolidated Score', value: '94% (24.6/25 Assignments · 69/75 Exam)' },
      { label: 'Standing', value: 'Elite & Topper (Top 2% of 82,864)' },
      { label: 'Roll Number', value: 'NPTEL26CS161S486906032' },
      { label: 'Recommended Credits', value: '4 Credits (12-week course)' },
    ],
  },
  {
    id: 'sih-innovex-26',
    title: 'INNOVEX-26 — Smart India Hackathon 2026 Internal Round',
    issuer: 'Institution’s Innovation Council (IIC), ANITS',
    date: '07 Sep 2026',
    category: 'Hackathons',
    badge: 'Top Performer',
    description:
      'Shortlisted in INNOVEX-26, the college-level internal hackathon for Smart India Hackathon 2026, recognized as a Top Performer.',
    image: '/certificates/sih-innovex-26.webp',
    featured: true,
    details: [
      { label: 'Team', value: 'Sanctum (Role: Member)' },
      { label: 'Problem Statement', value: 'SIH26117 · Software Category' },
      { label: 'Roll No', value: 'A24126510263 · III/IV B.Tech CSE' },
      { label: 'Date', value: '07 September 2026' },
    ],
  },
  {
    id: 'ibm-ice-internship',
    title: 'Internship — Artificial Intelligence & Machine Learning',
    issuer: 'IBM ICE & Q2D (PEARL Program)',
    date: '20 May – 20 Jul 2026',
    category: 'Internships',
    badge: 'Internship',
    description:
      'Completed the CSE – UG Level 1 internship in Artificial Intelligence & Machine Learning through the PEARL Program in collaboration with IBM Innovation Centre for Education.',
    image: '/certificates/ibm-ice-internship.webp',
    featured: true,
    details: [
      { label: 'Program', value: 'PEARL Program · CSE – UG Level 1' },
      { label: 'Duration', value: '20 May 2026 to 20 July 2026' },
      { label: 'Application No', value: 'IBMP3602' },
      { label: 'Issued On', value: '10 September 2026' },
    ],
  },
  {
    id: 'hmi-industrial-training',
    title: 'Industrial Training — Secure Deduplication in Cloud',
    issuer: 'HMI Engineering Services, Visakhapatnam',
    date: 'Nov 2024 – May 2025',
    category: 'Internships',
    badge: 'Industrial Training',
    description:
      'Completed six-month industrial training on "Secure Deduplication of Encrypted Data in Cloud" at HMI Engineering Services (ISO 9001:2015 certified).',
    image: '/certificates/hmi-industrial-training.webp',
    isPortrait: true,
    details: [
      { label: 'Duration', value: '18 Nov 2024 to 17 May 2025' },
      { label: 'Topic', value: 'Secure Deduplication of Encrypted Data in Cloud' },
      { label: 'Location', value: 'Dwarakanagar, Visakhapatnam' },
      { label: 'Regd. No.', value: '22173-CM-041 (Diploma CME)' },
    ],
  },
  {
    id: 'ibm-prompt-engineering',
    title: 'The Art of Prompt Engineering',
    issuer: 'IBM Skills Network · Cognitive Class',
    date: '06 Oct 2025',
    category: 'Certifications',
    badge: 'Verified Course',
    description:
      'Successfully completed and received a passing grade in The Art of Prompt Engineering (GPXX0TGVEN), provided by IBM Developer Skills Network.',
    image: '/certificates/ibm-prompt-engineering.webp',
    pdfUrl: '/certificates/pdf/ibm-prompt-engineering.pdf',
    verifyUrl: 'https://courses.cognitiveclass.ai/certificates/3e7f095f4a304d769a5fbdb8e20a0c4c',
    details: [
      { label: 'Course Code', value: 'GPXX0TGVEN' },
      { label: 'Provider', value: 'IBM Developer Skills Network' },
      { label: 'Platform', value: 'cognitiveclass.ai' },
      { label: 'Date', value: 'October 6, 2025' },
    ],
  },
  {
    id: 'deloitte-cyber',
    title: 'Deloitte — Cyber Job Simulation',
    issuer: 'Deloitte (via Forage)',
    date: '21 Sep 2025',
    category: 'Certifications',
    badge: 'Job Simulation',
    description:
      'Completed practical job simulation tasks in Cyber security issued by Deloitte through Forage.',
    image: '/certificates/deloitte-cyber.webp',
    pdfUrl: '/certificates/pdf/deloitte-cyber.pdf',
    details: [
      { label: 'Domain', value: 'Cyber security' },
      { label: 'Completed', value: 'September 21st, 2025' },
      { label: 'Enrolment Code', value: 'LDkR3ueuDC4F6Y4oZ' },
      { label: 'User Code', value: '68cfaae494597f85875879b6' },
    ],
  },
  {
    id: 'tata-genai-analytics',
    title: 'Tata — GenAI Powered Data Analytics Simulation',
    issuer: 'Tata (via Forage)',
    date: '19 Sep 2025',
    category: 'Certifications',
    badge: 'Job Simulation',
    description:
      'Completed practical tasks in exploratory data analysis, AI delinquency prediction, data storytelling, and AI-driven collections strategy.',
    image: '/certificates/tata-genai-analytics.webp',
    pdfUrl: '/certificates/pdf/tata-genai-analytics.pdf',
    details: [
      { label: 'Completed', value: 'September 19th, 2025' },
      { label: 'Enrolment Code', value: 'XYMc6kHnbwCwHw2ra' },
      { label: 'User Code', value: '68cd6a2f010f69612c01df37' },
      { label: 'Focus', value: 'EDA, Risk Profiling & AI Analytics' },
    ],
  },
  {
    id: 'code-roulette',
    title: 'Code Roulette — Technical Coding Event',
    issuer: 'Analytics Club & Dept. of CSE, ANITS',
    date: '16 Mar 2026',
    category: 'Hackathons',
    badge: 'Participation',
    description:
      'Active participation in Code Roulette, a technical event focused on debugging, coding challenges, and analytical problem-solving.',
    image: '/certificates/code-roulette.webp',
    details: [
      { label: 'Event Focus', value: 'Debugging, Coding & Problem-Solving' },
      { label: 'Organizers', value: 'Analytics Club & Dept. of CSE, ANITS' },
      { label: 'Roll No', value: 'A24126510263' },
      { label: 'Date', value: '16 March 2026' },
    ],
  },
  {
    id: 'merit-3rd-year',
    title: 'Academic Merit — First Place (3rd Year Diploma)',
    issuer: 'Government Polytechnic, Anakapalli',
    date: '15 Aug 2024',
    category: 'Academic Merit',
    badge: 'First Place',
    description:
      'Awarded First Place in Academics during 3rd Year Diploma in Computer Engineering on the 78th Independence Day Celebrations.',
    image: '/certificates/merit-3rd-year.webp',
    details: [
      { label: 'Standing', value: 'First Place in Academics (3rd Year)' },
      { label: 'Occasion', value: '78th Independence Day (15-08-2024)' },
      { label: 'PIN', value: '22173-CM-041' },
    ],
  },
  {
    id: 'merit-2nd-year-annual',
    title: 'Academic Excellence — First Place (2nd Year / 3rd Sem)',
    issuer: 'Government Polytechnic, Anakapalli',
    date: '2024',
    category: 'Academic Merit',
    badge: 'First Place',
    description:
      'Awarded First Place in Academic Excellence during 2nd Year (3rd Semester) at the 16th Annual Day Celebrations.',
    image: '/certificates/merit-2nd-year-annual.webp',
    details: [
      { label: 'Standing', value: 'First Place — 2nd Year (3rd Semester)' },
      { label: 'Occasion', value: '16th Annual Day Celebrations' },
      { label: 'PIN', value: '22173-CM-041' },
    ],
  },
  {
    id: 'merit-1st-year-indep',
    title: 'Academic Merit — First Place (1st Year Diploma)',
    issuer: 'Government Polytechnic, Anakapalli',
    date: '15 Aug 2023',
    category: 'Academic Merit',
    badge: 'First Place',
    description:
      'Awarded First Place in 1st Year Diploma in Computer Engineering on Independence Day Celebrations.',
    image: '/certificates/merit-1st-year-indep.webp',
    details: [
      { label: 'Standing', value: 'First Place — 1st Year Academics' },
      { label: 'Occasion', value: 'Independence Day (15-08-2023)' },
      { label: 'PIN', value: '22173-CM-041' },
    ],
  },
  {
    id: 'cultural-pyramids-2023',
    title: 'Cultural Competition — Republic Day 2023',
    issuer: 'Government Polytechnic, Anakapalli',
    date: '26 Jan 2023',
    category: 'Other',
    badge: 'Participation',
    description:
      'Merit certificate for participation in the Cultural (Pyramids) Competition during Republic Day 2023 Celebrations.',
    image: '/certificates/cultural-pyramids-2023.webp',
    details: [
      { label: 'Activity', value: 'Cultural (Pyramids) Competition' },
      { label: 'Occasion', value: 'Republic Day 2023 (26-01-2023)' },
      { label: 'PIN', value: '22173-CM-041' },
    ],
  },
  {
    id: 'fire-safety-2023',
    title: 'Fire & Safety Training Certificate',
    issuer: 'Kings Institute of Fire & Safety Engineers',
    date: '26 Jul 2023',
    category: 'Other',
    badge: 'Safety Training',
    description:
      'Completed Fire & Safety training conducted by Kings Institute of Fire & Safety Engineers at Government Polytechnic, Anakapalli.',
    image: '/certificates/fire-safety-2023.webp',
    details: [
      { label: 'Conductor', value: 'Kings Institute of Fire & Safety Engineers' },
      { label: 'Venue', value: 'Government Polytechnic, Anakapalli' },
      { label: 'Date', value: '26 July 2023' },
    ],
  },
];
