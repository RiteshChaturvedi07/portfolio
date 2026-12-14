export type CertificateCategory =
  | 'National Hackathon'
  | 'Internship & Training'
  | 'Technical & Quizzes'
  | 'School Exhibition'
  | 'Early Creative';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: CertificateCategory;
  highlight?: boolean;
  summary: string;
  imagePath: string;
  isEarlyCreative?: boolean;
  privacyNote?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'sih-2024',
    title: 'Smart India Hackathon 2024 — Grand Finale',
    issuer: 'Ministry of Education, AICTE & MIT-ADT University, Pune',
    date: '11–15 December 2024',
    category: 'National Hackathon',
    highlight: true,
    summary:
      'National Grand Finalist (Hardware Edition) with Team Soul for Problem Statement SIH1583 (DMRC / MoHUA — AeroPulse Metro Tunnel Booster Fan Monitoring System).',
    imagePath: './images/certificates/cam-13.jpg',
  },
  {
    id: 'idea-lab-2023',
    title: 'Prototype Development Internship',
    issuer: 'BIT AICTE IDEA Lab, Bhilai Institute of Technology, Durg',
    date: '5 June – 20 July 2023',
    category: 'Internship & Training',
    highlight: true,
    summary:
      'One-month hands-on internship covering G-code/M-code, laser cutting, CNC machining, 3D scanning & printing, PCB design & fabrication, and IoT/ML product development.',
    imagePath: './images/certificates/cam-01.jpg',
  },
  {
    id: 'csvtu-iot',
    title: 'Basics of Internet of Things (IoT) — Grade B+',
    issuer: 'CSVTU Bhilai (Centre for Skill Development & Informal Education)',
    date: '23 July – 23 August 2021',
    category: 'Internship & Training',
    highlight: true,
    summary:
      'Completed formal online university training in Internet of Things fundamentals, Arduino interfacing, and hardware-software systems with a B+ grade.',
    imagePath: './images/certificates/cam-02.jpg',
    privacyNote: 'Registration number and family details redacted for privacy.',
  },
  {
    id: 'bitshine-2023',
    title: 'BITSHINE 2023 — Certificate of Participation',
    issuer: 'BIT AICTE IDEA Lab & Dept. of CSE, BIT Durg',
    date: '8 & 24 February 2023',
    category: 'Internship & Training',
    summary:
      'Participated in BITSHINE 2023, jointly organized by BIT AICTE IDEA Lab and the Department of Computer Science & Engineering at BIT Durg.',
    imagePath: './images/certificates/bitshine-2023.jpg',
  },
  {
    id: 'python-quiz-100',
    title: 'Python Quiz Competition — 100% Passing Score',
    issuer: 'Quick Learner Educational Hub',
    date: 'July 2021',
    category: 'Technical & Quizzes',
    summary: 'Completed the Python programming quiz competition with a 100% passing score.',
    imagePath: './images/certificates/cam-03.jpg',
    privacyNote: 'Certificate identifier redacted for privacy.',
  },
  {
    id: 'itronix-python',
    title: 'Getting Started with Python',
    issuer: 'Itronix Solutions',
    date: '8 July 2021',
    category: 'Technical & Quizzes',
    summary: 'Completed online introductory Python course and assessment during self-directed learning phase.',
    imagePath: './images/certificates/cam-07.jpg',
    privacyNote: 'Certificate ID and verification URL redacted.',
  },
  {
    id: 'itronix-ai',
    title: 'Artificial Intelligence Quiz',
    issuer: 'Itronix Solutions',
    date: '8 July 2021',
    category: 'Technical & Quizzes',
    summary: 'Completed foundational Artificial Intelligence online quiz assessment.',
    imagePath: './images/certificates/cam-05.jpg',
    privacyNote: 'Certificate ID and verification URL redacted.',
  },
  {
    id: 'itronix-photoshop',
    title: 'Adobe Photoshop Quiz',
    issuer: 'Itronix Solutions',
    date: '8 July 2021',
    category: 'Technical & Quizzes',
    summary: 'Completed online quiz assessment in Adobe Photoshop and digital imaging fundamentals.',
    imagePath: './images/certificates/cam-04.jpg',
    privacyNote: 'Certificate ID and verification URL redacted.',
  },
  {
    id: 'itronix-ethical-hacking',
    title: 'Quiz on Ethical Hacking',
    issuer: 'Itronix Solutions',
    date: 'March 2021',
    category: 'Technical & Quizzes',
    summary: 'Completed foundational cybersecurity and ethical hacking awareness quiz.',
    imagePath: './images/certificates/cam-06.jpg',
    privacyNote: 'Reference number redacted for privacy.',
  },
  {
    id: 'spectrum-2018',
    title: 'Spectrum 2018 — Annual School Exhibition (Computer)',
    issuer: 'Montfort School, Ambikapur',
    date: '2018',
    category: 'School Exhibition',
    summary:
      'Participated under the Computer subject in Montfort School’s Annual Exhibition Fest—where my first HTML website (Seven Wonders of the World) debuted.',
    imagePath: './images/certificates/cam-12.jpg',
    privacyNote: 'Family details redacted for privacy.',
  },
  // Early Creative ("Creativity before code")
  {
    id: 'bajaj-drawing-2014',
    title: 'Drawing — Certificate of Appreciation',
    issuer: 'Bajaj Capital',
    date: '8 February 2014',
    category: 'Early Creative',
    isEarlyCreative: true,
    summary: 'Recognized for participation and exemplary performance in Drawing during early school years.',
    imagePath: './images/certificates/cam-11.jpg',
  },
  {
    id: 'montfort-noticeboard-2015',
    title: 'Notice Board Competition — First Place',
    issuer: 'Montfort School, Ambikapur',
    date: '2015 – 2016',
    category: 'Early Creative',
    isEarlyCreative: true,
    summary: 'Secured First place in inter-house Notice Board visual design activity (Class VII).',
    imagePath: './images/certificates/cam-08.jpg',
    privacyNote: 'Family details redacted for privacy.',
  },
  {
    id: 'montfort-collage-2015',
    title: 'Collage Competition — First Place',
    issuer: 'Montfort School, Ambikapur',
    date: '2015 – 2016',
    category: 'Early Creative',
    isEarlyCreative: true,
    summary: 'Secured First place in inter-house Collage art competition (Class VII).',
    imagePath: './images/certificates/cam-09.jpg',
    privacyNote: 'Family details redacted for privacy.',
  },
  {
    id: 'montfort-dance-2016',
    title: 'Annual Function Dance — Second Place',
    issuer: 'Montfort School, Ambikapur',
    date: '2016 – 2017',
    category: 'Early Creative',
    isEarlyCreative: true,
    summary: 'Awarded Second place in Montfort School’s Annual Function Dance competition (Class VIII).',
    imagePath: './images/certificates/cam-10.jpg',
  },
];

export const MAJOR_MILESTONES = [
  {
    label: 'National Hackathon',
    title: 'Smart India Hackathon 2024 — Hardware Grand Finalist',
    detail: 'Team Soul · Problem Statement SIH1583 (DMRC / MoHUA) · MIT-ADT University, Pune · 11–15 Dec 2024',
  },
  {
    label: 'Product Engineering',
    title: 'Independently Built & Deployed RVC Multi-Tenant SaaS',
    detail: 'Solo end-to-end design, Next.js + Supabase architecture, Vitest & Playwright testing, live Netlify beta',
  },
  {
    label: 'Academic Honors',
    title: 'Diploma CSE — 81.23% (First Division with Distinction)',
    detail: 'Government Polytechnic, Ambikapur (CSVTU) · Followed by B.Tech CSE (2026, CPI 7.15/10) at BIT Durg',
  },
  {
    label: 'Leadership & Delivery',
    title: 'VP, Computer Science Association & 5+ Freelance Projects',
    detail: 'Coordinated 200+ student community (2023–2024) while delivering real web & database apps since Jan 2023',
  },
];

export const ADDITIONAL_RECORDED_ACHIEVEMENTS = [
  {
    title: 'ISRO START Program — Overview of Space Science & Technology',
    type: 'Learning Program',
  },
  {
    title: 'NPTEL — Introduction to Internet of Things (IoT)',
    type: 'Coursework',
  },
  {
    title: 'NPTEL — Signals and Systems',
    type: 'Coursework',
  },
  {
    title: 'BIIT Computer Education — C, C++ & Data Structures',
    type: 'Foundational Training',
  },
  {
    title: 'IIC BIT Durg — Business Plan Competition Awardee / Participation',
    type: 'Campus Innovation',
  },
  {
    title: 'SIDSET 2023 — Ideation Category (Third Rank)',
    type: 'Ideation Recognition',
  },
];
