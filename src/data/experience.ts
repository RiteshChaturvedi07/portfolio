export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  type: 'Freelance' | 'Product Initiative' | 'Leadership' | 'Vocational Training';
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  note?: string;
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'freelance-dev',
    role: 'Freelance Software Developer',
    organization: 'Independent / Self-Employed',
    type: 'Freelance',
    period: 'January 2023 – Present',
    location: 'Remote · India',
    summary:
      'Delivered 5+ custom web applications and database-backed solutions for students and small businesses with end-to-end engineering ownership.',
    highlights: [
      'Gathered client requirements directly and translated practical workflows into clear software scopes',
      'Designed normalized relational database schemas and structured full-stack architectures',
      'Developed responsive frontends, backend APIs, and authentication workflows',
      'Handled automated/manual testing, live cloud hosting, deployment, and post-delivery troubleshooting',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'MySQL', 'PHP', 'Netlify'],
  },
  {
    id: 'rvc-builder',
    role: 'Independent Product Builder',
    organization: 'RVC — Multi-Tenant SaaS Initiative',
    type: 'Product Initiative',
    period: '2026 – Present',
    location: 'Independent Build',
    summary:
      'Independently building a multi-tenant software product initiative focused on practical operational software for small businesses, starting with Restaurant OS.',
    highlights: [
      'Owned product research, UX workflows, multi-tenant database design, and full-stack Next.js/Supabase implementation',
      'Shipped customer QR ordering, real-time Kitchen Display System, GST billing, and Super-Admin tenant console',
      'Implemented Vitest unit tests and Playwright end-to-end tests; deployed live beta on Netlify and tested with real users',
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Vitest', 'Playwright'],
    note: 'Independent software product initiative (not presented as a registered corporate entity).',
  },
  {
    id: 'csa-vp',
    role: 'Vice President',
    organization: 'Computer Science Association, BIT Durg',
    type: 'Leadership',
    period: 'February 2023 – October 2024',
    location: 'Durg, Chhattisgarh',
    summary:
      'Led and coordinated a departmental technical community of 200+ Computer Science students across competitions, seminars, and campus festivals.',
    highlights: [
      'Organized blind coding competitions, hands-on technical workshops, and cybersecurity awareness sessions',
      'Coordinated BGMI gaming tournaments, creative showcases, and OJAS 2024 festival events',
      'Managed volunteer delegation, scheduling, and faculty-student coordination',
    ],
    technologies: ['Leadership', 'Event Operations', 'Community Building', 'Public Communication'],
  },
  {
    id: 'idea-lab',
    role: 'Vocational Trainee — Prototype Development',
    organization: 'BIT AICTE IDEA Lab',
    type: 'Vocational Training',
    period: '5 June – 20 July 2023',
    location: 'BIT Durg, Chhattisgarh',
    summary:
      'Hands-on engineering internship focused on IoT, embedded systems, hardware fabrication, and end-to-end physical-digital prototyping.',
    highlights: [
      'Worked with Arduino, ESP32, ESP8266, sensor calibration, and IoT/ML product prototyping',
      'Trained on AutoCAD, G-code/M-code preparation, CNC machining, laser cutting, and 3D scanning & printing',
      'Designed and fabricated Printed Circuit Boards (PCBs) from schematic to working hardware',
    ],
    technologies: ['ESP32', 'Arduino', 'PCB Fabrication', 'AutoCAD', '3D Printing', 'CNC & Laser'],
  },
];
