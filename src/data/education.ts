import { EducationEntry, ExperienceEntry } from '../types/portfolio';

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'btech-anits',
    degree: 'B.Tech — Computer Science and Engineering',
    institution: 'Anil Neerukonda Institute of Technology and Sciences',
    location: 'Visakhapatnam, Andhra Pradesh',
    period: '2025 – 2028',
    score: 'CGPA: 9.2/10',
  },
  {
    id: 'diploma-anakapalli',
    degree: 'Diploma — Computer Engineering',
    institution: 'Government Polytechnic, Anakapalli',
    location: 'Anakapalli, Andhra Pradesh',
    period: '2022 – 2025',
    score: '96%',
  },
  {
    id: 'ssc-haragopal',
    degree: 'SSC (Secondary School Certificate)',
    institution: 'Sri Haragopal School',
    location: 'Visakhapatnam, Andhra Pradesh',
    period: '2021 – 2022',
    score: '96%',
  },
];

export const EXPERIENCE_RECORDS: ExperienceEntry[] = [
  {
    id: 'ibm-ai-ml-internship',
    kind: 'internship',
    title: 'Internship — Artificial Intelligence & Machine Learning (CSE - UG Level 1)',
    organization: 'IBM Innovation Centre for Education (IBM ICE) & Q2D',
    program: 'PEARL Program (Quantum Quotient Decode)',
    period: '20 May 2026 – 20 July 2026',
    verifiedSummary:
      'Completed the UG Level 1 internship providing practical exposure, industry-relevant knowledge, and hands-on learning in Artificial Intelligence & Machine Learning. Certificate No. IBMP3602 (Issued 10 September 2026).',
    certificateId: 'ibm-internship',
  },
  {
    id: 'hmi-industrial-training',
    kind: 'training',
    title: 'Industrial Training — Secure Deduplication of Encrypted Data in Cloud',
    organization: 'HMI Engineering Services',
    period: 'November 2024 – May 2025',
    location: 'Dwarakanagar, Visakhapatnam',
    verifiedSummary:
      'Completed six-month industrial training (18 November 2024 – 17 May 2025) as a Trainee during Diploma in Computer Engineering, focusing on secure deduplication of encrypted data in cloud environments.',
    certificateId: 'hmi-training',
  },
];
