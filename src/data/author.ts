import { ChapterMeta } from '../types/portfolio';

export const AUTHOR_PROFILE = {
  bookTitle: 'THE UNWRITTEN STORY',
  archiveTitle: 'THE UNWRITTEN ARCHIVE',
  coverInscription: 'Some stories are told. Others are built.',
  name: 'Thottadi Jaswanth',
  identity: 'Software Developer & Problem Solver',
  mindset: 'Learn. Architect. Ship. Iterate.',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  email: 'jaswanththottadi@gmail.com',
  phone: '8498883196',
  phoneFormatted: '+91 8498883196',
  introduction:
    'A Computer Science undergraduate interested in building practical software solutions, solving challenging problems, and exploring the intersection of software engineering and emerging technologies.',
  interests: [
    'Software Development',
    'Problem Solving',
    'Artificial Intelligence',
    'Full-Stack Engineering',
    'Cloud Technologies',
  ],
  links: {
    github: 'https://github.com/thottadijaswanth',
    linkedin: 'https://www.linkedin.com/in/jaswanth-thottadi/',
    leetcode: 'https://leetcode.com/u/vdOziJsqrH/',
    geeksforgeeks: 'https://www.geeksforgeeks.org/profile/sleepyshirrr7',
    resumePdf: `${import.meta.env.BASE_URL}Thottadi_Jaswanth_Resume.pdf`,
  },
  closingMessage:
    'And so, we reach the final page. Though, I suspect this story is far from finished.',
  finalInscription: 'Every ending is simply an invitation to begin again.',
} as const;

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'author',
    roman: 'I',
    number: 1,
    title: 'Chapter I — The Author',
    subtitle: 'The Person Behind the Creation',
    folioLabel: 'Folio I · Identity & Lineage',
    archivistWhisper:
      'Every manuscript begins with a hand that dared to hold the quill. Look closely at the foundations laid before the grander works.',
  },
  {
    id: 'spellbook',
    roman: 'II',
    number: 2,
    title: 'Chapter II — The Spellbook',
    subtitle: 'Knowledge and Technical Skills',
    folioLabel: 'Folio II · The Arcana of Craft',
    archivistWhisper:
      'Tongues of syntax, laws of memory and computation, and instruments forged through practice—each inscribed without exaggeration.',
  },
  {
    id: 'worlds',
    roman: 'III',
    number: 3,
    title: "Chapter III — The Worlds I've Built",
    subtitle: 'Projects and Engineering',
    folioLabel: 'Folio III · Five Gateways',
    archivistWhisper:
      'Here the ink deepens. Beyond these five engraved portals lie living systems—each crafted to solve a real, stubborn problem.',
  },
  {
    id: 'milestones',
    roman: 'IV',
    number: 4,
    title: 'Chapter IV — The Milestones',
    subtitle: 'Recognition Along the Journey',
    folioLabel: 'Folio IV · Archived Seals',
    archivistWhisper:
      'Parchment preserves what effort earned: hackathons, academic honors, industrial training, and verified credentials kept in the vault.',
  },
  {
    id: 'unwritten',
    roman: 'V',
    number: 5,
    title: 'Chapter V — The Unwritten Chapter',
    subtitle: "Let's Build Something Together",
    folioLabel: 'Folio V · The Open Page',
    archivistWhisper:
      'The remaining leaves of this volume await new ink. Should your quest align with his craft, reach across the table.',
  },
];

export const ARCHIVIST_INTRO_LINES = [
  'Oh. A visitor.',
  "It's been a while since someone wandered this far into the archive.",
  'Looking for something in particular? Or simply curious?',
  'Before you rests an unwritten volume—chronicling the craft, creations, and journey of Thottadi Jaswanth.',
];
