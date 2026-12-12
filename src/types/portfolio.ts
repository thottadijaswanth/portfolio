export type ChapterId =
  | 'author'
  | 'spellbook'
  | 'worlds'
  | 'milestones'
  | 'unwritten';

export interface ChapterMeta {
  id: ChapterId;
  roman: string;
  number: number;
  title: string;
  subtitle: string;
  folioLabel: string;
  archivistWhisper: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export interface ExperienceEntry {
  id: string;
  kind: 'training' | 'internship';
  title: string;
  organization: string;
  program?: string;
  period: string;
  location?: string;
  verifiedSummary: string;
  certificateId?: string;
}

export interface SkillSection {
  id: string;
  arcaneTitle: string;
  title: string;
  description: string;
  sigil: 'quill' | 'compass' | 'astrolabe' | 'anvil';
  items: {
    name: string;
    note?: string;
  }[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectEntry {
  id: string;
  roman: string;
  name: string;
  tagline: string;
  category: string;
  status?: string;
  overview: string;
  problem: string;
  solution: string;
  highlights?: string[];
  features: string[];
  stack: string[];
  languages?: string[];
  liveUrl: string | null;
  liveLabel?: string;
  apkUrl?: string | null;
  apkLabel?: string;
  githubUrl: string | null;
  screenshots: ProjectScreenshot[];
  portalMotif: 'crystal' | 'scroll' | 'vault' | 'forge' | 'prism' | 'constellation';
}

export type CertificateCategory =
  | 'hackathons'
  | 'competitions'
  | 'internships'
  | 'training'
  | 'certifications'
  | 'academic-merit'
  | 'other';

export interface CertificateRecord {
  id: string;
  title: string;
  category: CertificateCategory;
  categoryLabel: string;
  issuer: string;
  date: string;
  badge?: string;
  description: string;
  verifiedDetails: string[];
  imageSrc: string;
  pdfHref?: string;
  verificationUrl?: string;
}
