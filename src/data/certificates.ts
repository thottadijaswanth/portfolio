import { CertificateRecord } from '../types/portfolio';

import megaHackathonImg from '../assets/certificates/mega-hackathon.webp';
import sihHackathonImg from '../assets/certificates/sih-hackathon.webp';
import codeRouletteImg from '../assets/certificates/code-roulette.webp';
import ibmInternshipImg from '../assets/certificates/ibm-internship.webp';
import hmiTrainingImg from '../assets/certificates/hmi-training.webp';
import nptelIotImg from '../assets/certificates/nptel-iot.webp';
import ibmPromptImg from '../assets/certificates/ibm-prompt-engineering.webp';
import deloitteCyberImg from '../assets/certificates/deloitte-cyber.webp';
import tataGenAiImg from '../assets/certificates/tata-genai-analytics.webp';
import merit1Img from '../assets/certificates/merit-1-republic-day.webp';
import merit21Img from '../assets/certificates/merit-2-1-independence-day.webp';
import merit22Img from '../assets/certificates/merit-2-2-annual-day.webp';
import merit3Img from '../assets/certificates/merit-3-academics.webp';
import fireSafetyImg from '../assets/certificates/fire-safety.webp';

export const CERTIFICATE_RECORDS: CertificateRecord[] = [
  {
    id: 'mega-hackathon',
    title: 'Talent AP Mega Hackathon — Second Prize',
    category: 'hackathons',
    categoryLabel: 'Hackathons',
    issuer: 'Talent AP · Hosted by ANITS · Sponsored by MEIL',
    date: '30–31 October 2026',
    badge: '2nd Prize · ₹1,50,000',
    description:
      'Secured Second Prize and a ₹1,50,000 cash prize at the Talent AP Mega Hackathon 2026 held at Anil Neerukonda Institute of Technology & Sciences (Autonomous), Visakhapatnam.',
    verifiedDetails: [
      'Placement: Second Prize',
      'Cash Prize: ₹1,50,000 (verified in resume)',
      'Dates: 30th–31st October 2026',
      'Venue: ANITS (Autonomous), Visakhapatnam',
    ],
    imageSrc: megaHackathonImg,
  },
  {
    id: 'sih-hackathon',
    title: 'INNOVEX-26 — Internal Hackathon for Smart India Hackathon 2026',
    category: 'hackathons',
    categoryLabel: 'Hackathons',
    issuer: "Institution's Innovation Council (IIC), ANITS",
    date: '07 September 2026',
    badge: 'Top Performer · Shortlisted',
    description:
      'Shortlisted in INNOVEX-26, the college-level internal selection round for Smart India Hackathon 2026, and recognized as a Top Performer in the college-level round.',
    verifiedDetails: [
      'Recognition: Top Performer (College-level selection round)',
      'Team Name: Sanctum · Role: Member',
      'Problem Statement: SIH26117 · Category: Software',
      'Date: 07 September 2026 · ANITS',
    ],
    imageSrc: sihHackathonImg,
  },
  {
    id: 'code-roulette',
    title: 'Code Roulette — Technical Event Participation',
    category: 'competitions',
    categoryLabel: 'Competitions',
    issuer: 'Analytics Club & Department of CSE, ANITS',
    date: '16 March 2026',
    badge: 'Participation',
    description:
      'Certificate of participation for actively participating in Code Roulette, a technical event focused on debugging, coding challenges, and analytical problem-solving.',
    verifiedDetails: [
      'Type: Participation Certificate',
      'Focus: Debugging, coding challenges & analytical problem-solving',
      'Conducted by: Department of CSE & Analytics Club, ANITS',
      'Date: 16-03-2026',
    ],
    imageSrc: codeRouletteImg,
  },
  {
    id: 'ibm-internship',
    title: 'Artificial Intelligence & Machine Learning Internship (CSE - UG Level 1)',
    category: 'internships',
    categoryLabel: 'Internships',
    issuer: 'IBM Innovation Centre for Education (IBM ICE) & Q2D',
    date: '20 May – 20 July 2026',
    badge: 'Internship',
    description:
      'Completed an internship in "Artificial Intelligence & Machine Learning" through the PEARL Program organized by Q2D (Quantum Quotient Decode) in collaboration with IBM ICE.',
    verifiedDetails: [
      'Program: PEARL Program · CSE - UG Level 1',
      'Duration: 20th May 2026 to 20th July 2026',
      'Application No: IBMP3602 · Issued: 10th September 2026',
      'Focus: Practical exposure & hands-on learning in AI & Machine Learning',
    ],
    imageSrc: ibmInternshipImg,
  },
  {
    id: 'hmi-training',
    title: 'Industrial Training — Secure Deduplication of Encrypted Data in Cloud',
    category: 'training',
    categoryLabel: 'Industrial Training',
    issuer: 'HMI Engineering Services (Visakhapatnam)',
    date: '18 Nov 2024 – 17 May 2025',
    badge: 'Industrial Training',
    description:
      'Completed six months of industrial training on "Secure Deduplication of Encrypted Data in Cloud" at HMI Engineering Services, an ISO 9001:2015 certified organization.',
    verifiedDetails: [
      'Topic: Secure Deduplication of Encrypted Data in Cloud',
      'Duration: 18th November 2024 to 17th May 2025',
      'Organization: HMI Engineering Services, Dwarakanagar, Visakhapatnam',
      'Regd. No.: 22173-CM-041 (Diploma in Computer Engineering)',
    ],
    imageSrc: hmiTrainingImg,
  },
  {
    id: 'nptel-iot',
    title: 'NPTEL — Introduction to Internet of Things',
    category: 'certifications',
    categoryLabel: 'Certifications',
    issuer: 'NPTEL · IIT Kharagpur (MoE, Govt. of India)',
    date: 'Jul–Oct 2026 (12 Weeks)',
    badge: 'Elite · Topper 2% · 94%',
    description:
      'Earned Elite + Top 2% Topper certification in the 12-week Introduction to Internet of Things course from IIT Kharagpur with a consolidated score of 94%.',
    verifiedDetails: [
      'Consolidated Score: 94% (Assignments: 24.6/25 · Proctored Exam: 69/75)',
      'Standing: Elite & Topper (Top 2% among 82,864 registered candidates)',
      'Recommended Credits: 4 · Roll No: NPTEL26CS161S486906032',
    ],
    imageSrc: nptelIotImg,
    pdfHref: `${import.meta.env.BASE_URL}certificates/nptel-iot.pdf`,
  },
  {
    id: 'ibm-prompt-engineering',
    title: 'The Art of Prompt Engineering',
    category: 'certifications',
    categoryLabel: 'Certifications',
    issuer: 'IBM Skills Network · Cognitive Class',
    date: '06 October 2025',
    badge: 'Verified Course',
    description:
      'Completed and received a passing grade in The Art of Prompt Engineering (GPXX0TGVEN), provided by IBM Skills Network on cognitiveclass.ai.',
    verifiedDetails: [
      'Course Code: GPXX0TGVEN',
      'Provider: IBM Developer Skills Network (Issued by Cognitive Class)',
      'Completion Date: October 6, 2025',
    ],
    imageSrc: ibmPromptImg,
    pdfHref: `${import.meta.env.BASE_URL}certificates/ibm-prompt-engineering.pdf`,
    verificationUrl: 'https://courses.cognitiveclass.ai/certificates/3e7f095f4a304d769a5fbdb8e20a0c4c',
  },
  {
    id: 'deloitte-cyber',
    title: 'Deloitte — Cyber Job Simulation',
    category: 'certifications',
    categoryLabel: 'Certifications',
    issuer: 'Deloitte (via Forage)',
    date: '21 September 2025',
    badge: 'Job Simulation',
    description:
      'Completed practical job simulation tasks in Cyber security with Deloitte via Forage.',
    verifiedDetails: [
      'Practical Area: Cyber security',
      'Date: September 21st, 2025',
      'Enrolment Verification Code: LDkR3ueuDC4F6Y4oZ',
    ],
    imageSrc: deloitteCyberImg,
    pdfHref: `${import.meta.env.BASE_URL}certificates/deloitte-cyber.pdf`,
  },
  {
    id: 'tata-genai-analytics',
    title: 'Tata — GenAI Powered Data Analytics Job Simulation',
    category: 'certifications',
    categoryLabel: 'Certifications',
    issuer: 'Tata (via Forage)',
    date: '19 September 2025',
    badge: 'Job Simulation',
    description:
      'Completed practical tasks covering exploratory data analysis, AI delinquency prediction, business storytelling, and AI-driven collections strategy.',
    verifiedDetails: [
      'Tasks: Exploratory data analysis & risk profiling; Predicting delinquency with AI; Business report & data storytelling; AI-driven collections strategy',
      'Date: September 19th, 2025',
      'Enrolment Verification Code: XYMc6kHnbwCwHw2ra',
    ],
    imageSrc: tataGenAiImg,
    pdfHref: `${import.meta.env.BASE_URL}certificates/tata-genai-analytics.pdf`,
  },
  {
    id: 'merit-3-academics',
    title: 'Academic Merit — First Place (3rd Year Diploma)',
    category: 'academic-merit',
    categoryLabel: 'Academic Merit',
    issuer: 'Government Polytechnic, Anakapalli',
    date: '15 August 2024',
    badge: 'First Place',
    description:
      'Merit Certificate awarded for standing First place in Academics during 3rd Year Diploma in Computer Engineering, presented on the 78th Independence Day Celebrations.',
    verifiedDetails: [
      'Standing: First Place in Academics (3rd Year)',
      'Occasion: 78th Independence Day Celebrations (15-08-2024)',
      'PIN: 22173-CM-041 · Diploma in Computer Engineering',
    ],
    imageSrc: merit3Img,
  },
  {
    id: 'merit-2-2-annual-day',
    title: 'Academic Excellence — First Place (2nd Year / 3rd Semester)',
    category: 'academic-merit',
    categoryLabel: 'Academic Merit',
    issuer: 'Government Polytechnic, Anakapalli',
    date: '2024 (16th Annual Day)',
    badge: 'First Place',
    description:
      'Merit Certificate awarded for standing First place in Academic Excellence during 2nd Year (3rd Semester), presented on the 16th Annual Day Celebrations.',
    verifiedDetails: [
      'Standing: First Place in Academic Excellence (2nd Year, 3rd Semester)',
      'Occasion: 16th Annual Day Celebrations',
      'PIN: 22173-CM-041 · Diploma in Computer Engineering',
    ],
    imageSrc: merit22Img,
  },
  {
    id: 'merit-2-1-independence-day',
    title: 'Academic Merit — First Place (1st Year Diploma)',
    category: 'academic-merit',
    categoryLabel: 'Academic Merit',
    issuer: 'Government Polytechnic, Anakapalli',
    date: '15 August 2023',
    badge: 'First Place',
    description:
      'Merit Certificate awarded for standing First place in 1st Year Diploma in Computer Engineering, presented on Independence Day Celebrations.',
    verifiedDetails: [
      'Standing: First Place in 1st Year Academics',
      'Occasion: Independence Day Celebrations (15-08-2023)',
      'PIN: 22173-CM-041 · Diploma in Computer Engineering',
    ],
    imageSrc: merit21Img,
  },
  {
    id: 'merit-1-republic-day',
    title: 'Cultural Competition Participation (Pyramids)',
    category: 'other',
    categoryLabel: 'Other Certificates',
    issuer: 'Government Polytechnic, Anakapalli',
    date: '26 January 2023',
    badge: 'Participation',
    description:
      'Certificate awarded for participation in the Cultural (Pyramids) Competition held during Republic Day 2023 Celebrations in First Year Diploma.',
    verifiedDetails: [
      'Type: Cultural Competition Participation (Pyramids)',
      'Occasion: Republic Day 2023 Celebrations (26-01-2023)',
      'PIN: 22173-CM-041 · First Year Computer Engineering',
    ],
    imageSrc: merit1Img,
  },
  {
    id: 'fire-safety',
    title: 'Fire & Safety Training Certificate',
    category: 'other',
    categoryLabel: 'Other Certificates',
    issuer: 'Kings Institute of Fire & Safety Engineers',
    date: '26 July 2023',
    badge: 'Safety Training',
    description:
      'Certificate for satisfactorily undergoing training in Fire & Safety conducted by Kings Institute of Fire & Safety Engineers at Government Polytechnic, Anakapalli.',
    verifiedDetails: [
      'Conducted by: Kings Institute of Fire & Safety Engineers',
      'Venue: Government Polytechnic, Anakapalli',
      'Date: 26-07-2023',
    ],
    imageSrc: fireSafetyImg,
  },
];

export const CERTIFICATE_CATEGORIES = [
  { id: 'all', label: 'All Records' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'internships', label: 'Internships' },
  { id: 'training', label: 'Industrial Training' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'academic-merit', label: 'Academic Merit' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'other', label: 'Other Certificates' },
] as const;
