export interface ProofStat {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  context: string;
}

export interface EngineeringPrinciple {
  number: string;
  title: string;
  description: string;
  illustrationKey: 'build' | 'system' | 'ownership' | 'impact';
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  university?: string;
  location: string;
  period: string;
  result: string;
  distinction?: string;
  summary: string;
  coursework: string[];
}

export const PROFILE = {
  fullName: 'Ritesh Chaturvedi',
  initials: 'RC',
  positioning: 'Software Engineer & Product Builder',
  introLabel: "Hello, world. I'm Ritesh Chaturvedi.",
  brandStatementLine1: "I don't just",
  brandStatementLine2: 'write code.',
  brandStatementAccent: 'I build systems.',
  secondaryStatement:
    'From my first HTML website in school to building intelligent, connected and scalable software products.',
  philosophy: 'Curiosity drives me. Engineering defines me. Building is what I do.',
  rotatingRoles: [
    'Full Stack Developer',
    'Backend Engineer',
    'SaaS Product Builder',
    'AI & IoT Enthusiast',
    'Creative Technologist',
    'Independent Developer',
  ],
  heroDescription:
    "I'm a Computer Science Engineer and independent product builder passionate about creating scalable software, intelligent systems and connected digital experiences. From building my first HTML website in school to developing a complete multi-tenant SaaS platform, my journey has been driven by curiosity, experimentation and solving real-world problems.",
  availability: 'Open to engineering opportunities & collaborations',
  location: {
    city: 'Ambikapur',
    state: 'Chhattisgarh',
    country: 'India',
    openTo: ['Hyderabad', 'Bengaluru', 'Pune', 'Gurgaon', 'Remote / Hybrid'],
  },
  contact: {
    email: 'chaturvediritesh07@gmail.com',
    phone: '+91-9754647003',
    whatsappNumber: '919754647003',
    showPhoneNumber: true, // Toggle to false to hide phone number publicly
    github: 'https://github.com/RiteshChaturvedi07',
    linkedin: 'https://www.linkedin.com/in/ritesh-chaturvedi-050121221',
    rvcLive: 'https://rvc-beta.netlify.app/',
    rvcSource: 'https://github.com/RiteshChaturvedi07/RVC',
    resumePath: './documents/Ritesh_Chaturvedi_Resume.pdf',
  },
  portrait: {
    cutout: './images/portrait/ritesh-portrait-cutout.png',
    original: './images/portrait/ritesh-portrait.png',
  },
  heroMetadata: [
    { label: 'Base', value: 'India' },
    { label: 'Education', value: 'B.Tech CSE · 2026' },
    { label: 'Focus', value: 'Software & Systems' },
    { label: 'Status', value: 'Building' },
  ],
  proofStats: [
    {
      id: 'coding-start',
      value: 2018,
      label: 'Coding journey began',
      context: 'First HTML exhibition website in school (learning history, not employment)',
    },
    {
      id: 'freelance',
      value: 5,
      suffix: '+',
      label: 'Freelance projects delivered',
      context: 'Web applications & database solutions since January 2023',
    },
    {
      id: 'community',
      value: 200,
      suffix: '+',
      label: 'Student community led',
      context: 'Vice President, Computer Science Association, BIT Durg',
    },
    {
      id: 'sih',
      value: 2024,
      label: 'SIH Grand Finalist',
      context: 'Hardware Edition · Team Soul · MIT-ADT University, Pune',
    },
    {
      id: 'saas',
      value: 1,
      label: 'Multi-tenant SaaS built solo',
      context: 'RVC platform designed, built, tested & deployed end to end',
    },
    {
      id: 'graduation',
      value: 2026,
      label: 'B.Tech CSE graduate',
      context: 'Bhilai Institute of Technology, Durg · CPI 7.15/10',
    },
  ] as ProofStat[],
  aboutTitle: 'Curiosity was the beginning. Building became the habit.',
  aboutParagraphs: [
    'My journey into technology started during school in 2017–2018, when I created my first website about the Seven Wonders of the World using only HTML for a school exhibition. That simple project introduced me to the possibility of turning an idea into something people could actually interact with.',
    'After completing Class 10, I pursued a Diploma in Computer Science and Engineering at Government Polytechnic, Ambikapur. During the COVID-19 period, I used the additional time to explore technology far beyond my academic curriculum—studying programming, web development, operating systems, networking, cybersecurity fundamentals, hardware, digital design, and multimedia through independent experimentation.',
    'During my diploma, I discovered that I could learn unfamiliar technologies quickly and use them to solve real problems. When my final-year project required PHP and database development, I learned the necessary stack and independently implemented the complete Digital Notice Board application.',
    'I continued this hands-on approach throughout my B.Tech at Bhilai Institute of Technology, Durg, exploring full-stack engineering, artificial intelligence, computer vision, embedded systems, IoT, and software architecture. Along the way, I served as Vice President of the Computer Science Association, contributed to OJAS 2024, delivered freelance applications, and represented Team Soul at the Smart India Hackathon 2024 Grand Finale.',
    'Today, I focus on building practical, scalable, and intelligent software products. My independently developed multi-tenant SaaS platform, RVC, represents the culmination of my work across software engineering, product design, relational databases, automated testing, deployment, and real-world business workflows.',
  ],
  principles: [
    {
      number: '01',
      title: 'Learn by building',
      description:
        'Every new technology starts with shipping something tangible—from an HTML exhibition page to a full multi-tenant SaaS.',
      illustrationKey: 'build',
    },
    {
      number: '02',
      title: 'Understand the system, not just the syntax',
      description:
        'Connect sensors, databases, APIs, and interfaces as one coherent architecture rather than isolated code snippets.',
      illustrationKey: 'system',
    },
    {
      number: '03',
      title: 'Take ownership from idea to deployment',
      description:
        'Carry projects across requirements, relational schemas, backend APIs, UI design, automated testing, and live hosting.',
      illustrationKey: 'ownership',
    },
    {
      number: '04',
      title: 'Build technology that solves real problems',
      description:
        'Focus on practical utility—whether helping small businesses streamline operations or monitoring industrial metro fans.',
      illustrationKey: 'impact',
    },
  ] as EngineeringPrinciple[],
  education: [
    {
      id: 'btech',
      degree: 'B.Tech',
      field: 'Computer Science and Engineering',
      institution: 'Bhilai Institute of Technology, Durg',
      location: 'Durg, Chhattisgarh',
      period: '2022 – 2026',
      result: 'CPI 7.15 / 10',
      distinction: 'Completed in 2026',
      summary:
        'Focused on full-stack software engineering, computer vision, IoT prototyping at BIT AICTE IDEA Lab, student leadership as CSA Vice President, and Smart India Hackathon 2024 national finalist engineering.',
      coursework: [
        'Data Structures & Algorithms',
        'Operating Systems',
        'Computer Organization & Architecture',
        'Object-Oriented Programming',
        'Database Management Systems',
        'Theory of Computation',
        'Design & Analysis of Algorithms',
        'Compiler Design',
        'Computer Networks',
        'Software Engineering & Project Management',
        'Cryptography & Network Security',
        'Artificial Intelligence',
        'Machine Learning',
        'Data Mining & Warehousing',
        'Cloud Computing',
        'Soft Computing',
        'Android Application Development',
        'Data Analytics',
      ],
    },
    {
      id: 'diploma',
      degree: 'Diploma',
      field: 'Computer Science and Engineering',
      institution: 'Government Polytechnic, Ambikapur',
      university: 'Chhattisgarh Swami Vivekanand Technical University (CSVTU), Bhilai',
      location: 'Ambikapur, Chhattisgarh',
      period: '2019 – 2022',
      result: '81.23% Aggregate',
      distinction: 'First Division with Distinction',
      summary:
        'Built a strong foundation in programming, operating systems, hardware fundamentals, and independent experimentation. Independently coded the final-year Digital Notice Board system in PHP and MySQL.',
      coursework: [
        'C & C++ Programming',
        'Data Structures',
        'Operating Systems',
        'Database Management Systems',
        'Computer Architecture & Microprocessors',
        'Computer Networking',
        'Digital & Basic Electronic Engineering',
        'Web Scripting & E-Commerce',
        'Software Engineering',
        'Multimedia Technology',
      ],
    },
  ] as EducationItem[],
  leadership: {
    statement:
      'Engineering taught me how to solve technical problems. Leadership taught me how to solve problems with people.',
    csa: {
      role: 'Vice President — Computer Science Association',
      organization: 'Bhilai Institute of Technology, Durg',
      period: 'February 2023 – October 2024',
      reach: '200+ student community',
      responsibilities: [
        'Coordinating a departmental community of more than 200 students and student volunteers',
        'Organizing blind coding competitions and hands-on technical workshops',
        'Hosting cybersecurity awareness seminars and collaborative learning sessions',
        'Planning BGMI gaming tournaments and creative student engagement events',
        'Bridging communication between faculty mentors, organizers, and participating students',
      ],
    },
    ojas: {
      title: 'OJAS 2024 — College Festival Core Team',
      period: '2024',
      description:
        'Contributed as a core team organizer for BIT Durg’s annual festival OJAS 2024, coordinating creative and cultural events including painting, waste-to-craft, rangoli, and cross-department student activities.',
      activities: ['Painting Competitions', 'Waste-to-Craft', 'Rangoli', 'Cultural & Creative Coordination'],
    },
  },
  freelance: {
    headline: "Have an idea? Let's turn it into a working product.",
    summary:
      'Since January 2023, I have independently delivered 5+ web applications and database solutions for students and small businesses—owning requirements, architecture, development, testing, and live hosting.',
    services: [
      {
        title: 'Custom Web Application Development',
        detail: 'Responsive, maintainable web apps tailored to real operational workflows.',
      },
      {
        title: 'Full-Stack & SaaS MVP Engineering',
        detail: 'End-to-end product architecture using Next.js, React, TypeScript, Node.js, and PostgreSQL/Supabase.',
      },
      {
        title: 'Business Management & Admin Panels',
        detail: 'Role-based workspaces, inventory, billing, analytics, and multi-tenant operational dashboards.',
      },
      {
        title: 'Database Design & REST APIs',
        detail: 'Normalized relational data modeling, authentication, real-time sync, and third-party integrations.',
      },
      {
        title: 'Workflow Automation & AI-Assisted Tools',
        detail: 'Streamlining manual tasks with smart parsing, OCR, automated records, and modern developer tooling.',
      },
      {
        title: 'IoT & Computer Vision Prototyping',
        detail: 'ESP32 sensor pipelines, live telemetry dashboards, and OpenCV/MediaPipe proof-of-concept systems.',
      },
    ],
    process: [
      { step: '01', name: 'Discover', detail: 'Clarify the real workflow, constraints, and scope.' },
      { step: '02', name: 'Design', detail: 'Plan data models, interfaces, and system architecture.' },
      { step: '03', name: 'Develop', detail: 'Build clean, modular frontend, backend, and database layers.' },
      { step: '04', name: 'Test', detail: 'Validate user flows with unit and end-to-end testing.' },
      { step: '05', name: 'Deploy', detail: 'Ship reliably to cloud hosting with clean configurations.' },
      { step: '06', name: 'Improve', detail: 'Refine based on real usage and ongoing feedback.' },
    ],
  },
  currentlyBuilding: {
    title: 'Always building something.',
    description:
      'My primary ongoing product initiative is RVC—an independent multi-tenant business software platform focused on helping small businesses replace fragmented tools with clean, practical software.',
    focusAreas: [
      'Building industry-specific software modules on shared multi-tenant foundations',
      'Improving small-business operational workflows for Tier-2 and Tier-3 cities',
      'Exploring scalable SaaS architecture, backend reliability, and automated testing',
      'Developing intelligent automation and AI-assisted developer workflows',
    ],
    roadmap: [
      {
        item: 'Restaurant OS',
        status: 'Implemented',
        detail: 'QR table ordering, live Kitchen Display System, GST billing, menu builder, inventory & staff.',
      },
      {
        item: 'Multi-tenant platform & Super-admin console',
        status: 'Implemented',
        detail: '3-step onboarding, tenant management, subscription controls, UPI verification queue & audit log.',
      },
      {
        item: 'Additional business verticals',
        status: 'Planned',
        detail: 'Exploratory roadmap concepts: gym, school, property & landlord management, CRM, supplier ordering.',
      },
      {
        item: 'Custom business solutions',
        status: 'Future direction',
        detail: 'Tailored operational workflows and industry-specific digital modules built on RVC infrastructure.',
      },
    ],
  },
  personalSide: {
    title: 'Beyond the keyboard.',
    subtitle:
      'A brief look at the habits and interests that keep me grounded, curious, and balanced outside of engineering.',
    items: [
      {
        title: 'Fitness & Gym Training',
        detail: 'Consistent strength training builds discipline, patience, and daily focus.',
      },
      {
        title: 'Mountains & Nature',
        detail: 'Drawn to quiet landscapes, fresh air, and the perspective that comes from stepping outdoors.',
      },
      {
        title: 'Tea Enthusiast',
        detail: 'A good cup of chai fuels late-night debugging, system sketching, and thoughtful conversations.',
      },
      {
        title: 'Creative Design & Multimedia',
        detail: 'Longstanding interest in Photoshop, video editing, animation, and crafting visual polish.',
      },
      {
        title: 'Continuous Independent Learning',
        detail: 'Whether it is hardware, backend systems, or new AI workflows, curiosity remains the driver.',
      },
    ],
  },
};
