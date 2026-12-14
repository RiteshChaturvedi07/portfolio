export type ExperienceTier = 'Primary Working Stack' | 'Applied Project Experience' | 'Academic & Exploratory';

export interface SkillItem {
  name: string;
  tier: ExperienceTier;
  context: string;
  projectIds: string[];
}

export interface SkillCategory {
  id: string;
  code: string;
  name: string;
  shortName: string;
  summary: string;
  howIUseIt: string;
  skills: SkillItem[];
  featuredProjectIds: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    code: '01',
    name: 'Programming Languages',
    shortName: 'Languages',
    summary: 'Core typed and scripting languages used across production web systems, computer vision, and embedded code.',
    howIUseIt:
      'TypeScript and JavaScript anchor my full-stack product work; Python powers computer vision and ML integrations; SQL drives relational modeling; PHP and Java powered earlier web and Android projects.',
    featuredProjectIds: ['rvc', 'attendance-monitor', 'digital-notice-board', 'text-scanner'],
    skills: [
      {
        name: 'TypeScript',
        tier: 'Primary Working Stack',
        context: 'Strict end-to-end typing across Next.js UI, API routes, and Supabase schemas in RVC.',
        projectIds: ['rvc', 'website-clone'],
      },
      {
        name: 'JavaScript',
        tier: 'Primary Working Stack',
        context: 'Interactive web interfaces, Node.js APIs, and DOM workflows across freelance & personal builds.',
        projectIds: ['rvc', 'hometiffin', 'digital-notice-board', 'movie-ticket-booking'],
      },
      {
        name: 'Python',
        tier: 'Primary Working Stack',
        context: 'Computer vision pipelines, Flask backends, OpenCV, TensorFlow/Keras, and MediaPipe apps.',
        projectIds: ['attendance-monitor', 'number-plate', 'air-canvas'],
      },
      {
        name: 'SQL',
        tier: 'Primary Working Stack',
        context: 'Relational schema design, multi-tenant queries, and data storage in PostgreSQL and MySQL.',
        projectIds: ['rvc', 'aeropulse', 'digital-notice-board', 'movie-ticket-booking'],
      },
      {
        name: 'PHP',
        tier: 'Applied Project Experience',
        context: 'Server-side data ingestion for AeroPulse IoT telemetry and full-stack college web apps.',
        projectIds: ['aeropulse', 'digital-notice-board', 'movie-ticket-booking'],
      },
      {
        name: 'Java',
        tier: 'Applied Project Experience',
        context: 'Android camera-based OCR and text extraction module for the Medicine Detection team project.',
        projectIds: ['text-scanner'],
      },
      {
        name: 'C / C++',
        tier: 'Applied Project Experience',
        context: 'Microcontroller firmware for Arduino/ESP32 sensors and core data structures coursework.',
        projectIds: ['aeropulse'],
      },
      {
        name: 'Batch & Shell Scripting',
        tier: 'Academic & Exploratory',
        context: 'Local automation scripts, Linux environment management, and development tooling.',
        projectIds: [],
      },
    ],
  },
  {
    id: 'frontend',
    code: '02',
    name: 'Frontend Engineering',
    shortName: 'Frontend',
    summary: 'Component-driven interfaces, responsive layouts, and real-time operational dashboards.',
    howIUseIt:
      'I build responsive, accessible multi-role web experiences—from QR customer menus and live kitchen displays to real-time sensor dashboards.',
    featuredProjectIds: ['rvc', 'hometiffin', 'website-clone', 'digital-notice-board'],
    skills: [
      {
        name: 'React.js',
        tier: 'Primary Working Stack',
        context: 'Modular stateful UI architecture for RVC, HomeTiffin, and client web applications.',
        projectIds: ['rvc', 'hometiffin', 'website-clone'],
      },
      {
        name: 'Next.js',
        tier: 'Primary Working Stack',
        context: 'Full-stack routing, layouts, and multi-tenant workspace rendering for RVC.',
        projectIds: ['rvc'],
      },
      {
        name: 'Tailwind CSS',
        tier: 'Primary Working Stack',
        context: 'Design systems, responsive breakpoints, and clean utility styling across modern projects.',
        projectIds: ['rvc', 'hometiffin', 'website-clone'],
      },
      {
        name: 'HTML5 & CSS3',
        tier: 'Primary Working Stack',
        context: 'Semantic markup and custom layout craft since my first 2018 school exhibition project.',
        projectIds: ['seven-wonders', 'digital-notice-board', 'movie-ticket-booking', 'rvc'],
      },
      {
        name: 'Bootstrap',
        tier: 'Applied Project Experience',
        context: 'Rapid responsive admin and display interfaces in Digital Notice Board.',
        projectIds: ['digital-notice-board'],
      },
      {
        name: 'Component Architecture & UI/UX',
        tier: 'Primary Working Stack',
        context: 'Reusable design primitives for multi-role SaaS dashboards, onboarding flows, and print QR views.',
        projectIds: ['rvc', 'hometiffin'],
      },
    ],
  },
  {
    id: 'backend',
    code: '03',
    name: 'Backend & API Engineering',
    shortName: 'Backend & APIs',
    summary: 'RESTful services, real-time synchronization, authentication, and multi-tenant data flows.',
    howIUseIt:
      'Designing reliable server layers that connect user actions, relational databases, real-time order updates, and embedded hardware payloads.',
    featuredProjectIds: ['rvc', 'aeropulse', 'attendance-monitor', 'hometiffin'],
    skills: [
      {
        name: 'Node.js & Express.js',
        tier: 'Primary Working Stack',
        context: 'Server-side APIs, business workflow endpoints, and freelance backend services.',
        projectIds: ['rvc', 'hometiffin'],
      },
      {
        name: 'REST APIs',
        tier: 'Primary Working Stack',
        context: 'Structured API contracts connecting web portals, databases, and client applications.',
        projectIds: ['rvc', 'aeropulse', 'hometiffin'],
      },
      {
        name: 'Multi-Tenant Architecture',
        tier: 'Primary Working Stack',
        context: 'Workspace isolation, tenant onboarding, plan management, and super-admin controls in RVC.',
        projectIds: ['rvc'],
      },
      {
        name: 'Real-Time Sync & WebSockets',
        tier: 'Primary Working Stack',
        context: 'Live QR order status propagation from customer table to Kitchen Display via Supabase Realtime.',
        projectIds: ['rvc'],
      },
      {
        name: 'Flask',
        tier: 'Applied Project Experience',
        context: 'Python web backend bridging OpenCV/Keras pipelines with browser interfaces.',
        projectIds: ['attendance-monitor'],
      },
      {
        name: 'PHP Server Handling',
        tier: 'Applied Project Experience',
        context: 'ESP32 telemetry ingestion for AeroPulse and CRUD backends for diploma/college apps.',
        projectIds: ['aeropulse', 'digital-notice-board', 'movie-ticket-booking'],
      },
      {
        name: 'Django',
        tier: 'Academic & Exploratory',
        context: 'Explored Python web architecture and ORM workflows during B.Tech coursework.',
        projectIds: [],
      },
    ],
  },
  {
    id: 'databases',
    code: '04',
    name: 'Databases & Cloud',
    shortName: 'Databases & Cloud',
    summary: 'Relational schema design, managed auth/storage, real-time subscriptions, and cloud deployment.',
    howIUseIt:
      'Modeling normalized relational schemas for multi-tenant SaaS operations, IoT time-series records, and college systems, deployed cleanly to cloud hosts.',
    featuredProjectIds: ['rvc', 'aeropulse', 'digital-notice-board', 'movie-ticket-booking'],
    skills: [
      {
        name: 'PostgreSQL',
        tier: 'Primary Working Stack',
        context: 'Primary relational database powering RVC tenants, menus, orders, billing, and audit logs.',
        projectIds: ['rvc'],
      },
      {
        name: 'Supabase (Auth, DB, Realtime)',
        tier: 'Primary Working Stack',
        context: 'Managed PostgreSQL, authentication, and live kitchen/customer subscriptions in RVC.',
        projectIds: ['rvc'],
      },
      {
        name: 'MySQL',
        tier: 'Applied Project Experience',
        context: 'Sensor telemetry persistence in AeroPulse; notices & bookings in college web systems.',
        projectIds: ['aeropulse', 'digital-notice-board', 'movie-ticket-booking'],
      },
      {
        name: 'Netlify Deployment',
        tier: 'Primary Working Stack',
        context: 'Continuous production hosting for RVC live beta and frontend assignments.',
        projectIds: ['rvc', 'website-clone'],
      },
      {
        name: 'MongoDB & Redis',
        tier: 'Academic & Exploratory',
        context: 'Exploratory understanding of document databases, caching patterns, and cloud concepts.',
        projectIds: [],
      },
    ],
  },
  {
    id: 'ai-cv',
    code: '05',
    name: 'AI, ML & Computer Vision',
    shortName: 'AI & Vision',
    summary: 'Applied OpenCV pipelines, gesture tracking, face recognition, OCR, and ML portal integration.',
    howIUseIt:
      'Building practical computer-vision applications in Python and integrating trained models into responsive web applications.',
    featuredProjectIds: ['attendance-monitor', 'number-plate', 'air-canvas', 'aeropulse', 'text-scanner'],
    skills: [
      {
        name: 'OpenCV',
        tier: 'Applied Project Experience',
        context: 'Real-time frame processing for attendance tracking, number plate detection, and Air Canvas.',
        projectIds: ['attendance-monitor', 'number-plate', 'air-canvas'],
      },
      {
        name: 'TensorFlow / Keras',
        tier: 'Applied Project Experience',
        context: 'Experimental facial-expression classification integrated into the Attendance Monitor.',
        projectIds: ['attendance-monitor'],
      },
      {
        name: 'MediaPipe',
        tier: 'Applied Project Experience',
        context: '21-point hand landmark detection driving gesture-based drawing and color selection.',
        projectIds: ['air-canvas'],
      },
      {
        name: 'OCR & Text Recognition',
        tier: 'Applied Project Experience',
        context: 'Camera-based medicine label text extraction in Android and AI menu scanning in RVC.',
        projectIds: ['text-scanner', 'rvc'],
      },
      {
        name: 'ML Web Integration & Scikit-learn',
        tier: 'Applied Project Experience',
        context: 'Connecting teammate-built fault prediction ML models into the live AeroPulse dashboard.',
        projectIds: ['aeropulse'],
      },
      {
        name: 'AI-Assisted Software Dev',
        tier: 'Primary Working Stack',
        context: 'Accelerating prototyping, test scaffolding, and full-stack delivery with modern AI tools.',
        projectIds: ['rvc', 'hometiffin'],
      },
    ],
  },
  {
    id: 'iot',
    code: '06',
    name: 'IoT & Embedded Systems',
    shortName: 'IoT & Embedded',
    summary: 'Microcontroller communication, multi-sensor calibration, hardware-to-cloud pipelines, and rapid fabrication.',
    howIUseIt:
      'Proven at the Smart India Hackathon 2024 Grand Finale and BIT AICTE IDEA Lab—connecting physical sensors to live web dashboards.',
    featuredProjectIds: ['aeropulse'],
    skills: [
      {
        name: 'ESP32 & ESP8266',
        tier: 'Applied Project Experience',
        context: 'Inter-device wireless sensor sharing and gateway-to-server payloads in AeroPulse.',
        projectIds: ['aeropulse'],
      },
      {
        name: 'Arduino & Sensor Calibration',
        tier: 'Applied Project Experience',
        context: 'Integrating and calibrating RPM, vibration, gas, IR/fire, sound, temp, and humidity sensors.',
        projectIds: ['aeropulse'],
      },
      {
        name: 'Hardware-to-Cloud Telemetry',
        tier: 'Applied Project Experience',
        context: '2–3 second sensor polling pipeline feeding MySQL storage and live hazard alerts.',
        projectIds: ['aeropulse'],
      },
      {
        name: 'PCB Design & Rapid Prototyping',
        tier: 'Applied Project Experience',
        context: 'Hands-on PCB fabrication, 3D printing, CNC, laser cutting, and Tinkercad simulation at IDEA Lab.',
        projectIds: ['aeropulse'],
      },
    ],
  },
  {
    id: 'tools',
    code: '07',
    name: 'Tools, Testing & Deployment',
    shortName: 'Tools & Testing',
    summary: 'Automated testing, version control, API verification, and developer productivity workflows.',
    howIUseIt:
      'Ensuring product quality before launch through unit tests, Playwright E2E flows, structured Git workflows, and repeatable deployments.',
    featuredProjectIds: ['rvc', 'website-clone', 'text-scanner'],
    skills: [
      {
        name: 'Git & GitHub',
        tier: 'Primary Working Stack',
        context: 'Source control, project documentation, and public engineering portfolio repositories.',
        projectIds: ['rvc', 'attendance-monitor', 'number-plate', 'air-canvas', 'hometiffin'],
      },
      {
        name: 'Vitest & Playwright',
        tier: 'Primary Working Stack',
        context: 'Unit testing and full customer-to-kitchen end-to-end automated tests for RVC.',
        projectIds: ['rvc'],
      },
      {
        name: 'Postman & pnpm',
        tier: 'Primary Working Stack',
        context: 'API contract debugging and fast monorepo/workspace package management.',
        projectIds: ['rvc', 'hometiffin'],
      },
      {
        name: 'Linux, XAMPP & Apache',
        tier: 'Applied Project Experience',
        context: 'Local server stacks, phpMyAdmin database management, and Linux CLI environments.',
        projectIds: ['aeropulse', 'digital-notice-board', 'movie-ticket-booking'],
      },
      {
        name: 'Android Studio & Google AI Studio',
        tier: 'Applied Project Experience',
        context: 'Android OCR development and rapid AI-assisted product iteration.',
        projectIds: ['text-scanner', 'hometiffin'],
      },
    ],
  },
  {
    id: 'core-cs',
    code: '08',
    name: 'Core Computer Science',
    shortName: 'Core CS',
    summary: 'Academic engineering fundamentals underlying reliable software design.',
    howIUseIt:
      'Applying structured problem solving, relational normalization, operating systems awareness, and clean OOP principles across projects.',
    featuredProjectIds: ['rvc', 'aeropulse'],
    skills: [
      {
        name: 'DSA & OOP',
        tier: 'Primary Working Stack',
        context: 'Algorithmic problem solving and modular software design across TypeScript, Python, and Java.',
        projectIds: ['rvc', 'attendance-monitor'],
      },
      {
        name: 'DBMS & Normalization',
        tier: 'Primary Working Stack',
        context: 'Designing multi-tenant PostgreSQL and MySQL schemas with clean relational integrity.',
        projectIds: ['rvc', 'aeropulse', 'digital-notice-board'],
      },
      {
        name: 'OS & Computer Networks',
        tier: 'Applied Project Experience',
        context: 'HTTP/WebSocket flows, embedded local networking, and Linux system workflows.',
        projectIds: ['aeropulse', 'rvc'],
      },
      {
        name: 'Software Engineering, Compilers & Cryptography',
        tier: 'Academic & Exploratory',
        context: 'B.Tech CSE core foundations: Software Engineering, TOC, Compiler Design, and Cryptography basics.',
        projectIds: [],
      },
    ],
  },
  {
    id: 'cyber-systems',
    code: '09',
    name: 'Cybersecurity & Systems',
    shortName: 'Systems & Security',
    summary: 'Foundational security awareness, Linux troubleshooting, and computer hardware literacy.',
    howIUseIt:
      'Maintained as foundational systems awareness and security-minded coding practices (not presented as professional pentesting credentials).',
    featuredProjectIds: [],
    skills: [
      {
        name: 'Networking & Security Awareness',
        tier: 'Academic & Exploratory',
        context: 'Foundational network security concepts, cyber laws, and hosting CSA cybersecurity seminars.',
        projectIds: [],
      },
      {
        name: 'Ethical Hacking Fundamentals',
        tier: 'Academic & Exploratory',
        context: 'Self-directed exploration during 2020–2021 and foundational Itronix assessment.',
        projectIds: [],
      },
      {
        name: 'Linux, BIOS & Hardware Troubleshooting',
        tier: 'Applied Project Experience',
        context: 'Hands-on computer maintenance, system diagnostics, and OS configuration.',
        projectIds: [],
      },
    ],
  },
  {
    id: 'creative',
    code: '10',
    name: 'Creative & Digital Technologies',
    shortName: 'Creative & CAD',
    summary: 'Visual design, multimedia production, CAD fabrication, and scientific computation tools.',
    howIUseIt:
      'Blending visual craft with engineering—from designing crisp product interfaces and printable QR cards to CAD models and 3D-printed enclosures.',
    featuredProjectIds: ['rvc', 'aeropulse'],
    skills: [
      {
        name: 'UI/UX Design & Prototyping',
        tier: 'Primary Working Stack',
        context: 'Crafting clean customer ordering experiences, admin consoles, and portfolio storytelling.',
        projectIds: ['rvc', 'hometiffin'],
      },
      {
        name: 'Adobe Photoshop & Multimedia',
        tier: 'Applied Project Experience',
        context: 'Photo editing, video editing, animation, and event graphics for college clubs.',
        projectIds: [],
      },
      {
        name: 'AutoCAD & 3D Printing',
        tier: 'Applied Project Experience',
        context: 'Mechanical enclosures, laser cutting, and CNC G-code/M-code prototyping at BIT IDEA Lab.',
        projectIds: ['aeropulse'],
      },
      {
        name: 'MATLAB, Scilab & GNU Octave',
        tier: 'Academic & Exploratory',
        context: 'Academic engineering computation and signals analysis.',
        projectIds: [],
      },
    ],
  },
];

export const MARQUEE_TECH_LIST = [
  'TypeScript',
  'Next.js',
  'React',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'Tailwind CSS',
  'Python',
  'OpenCV',
  'TensorFlow',
  'MediaPipe',
  'ESP32',
  'MySQL',
  'Flask',
  'PHP',
  'Java',
  'Vitest',
  'Playwright',
  'Git',
  'Linux',
  'Netlify',
  'AutoCAD',
];
