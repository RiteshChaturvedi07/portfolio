export interface AssistantAction {
  label: string;
  sectionId?: string;
  projectId?: string;
  href?: string;
}

export interface AssistantResponse {
  text: string;
  actions?: AssistantAction[];
}

export const QUICK_PROMPTS = [
  'Tell me about Ritesh',
  'Show his strongest project',
  'What did he build at SIH?',
  'Explore technical skills',
  'Show freelance experience',
  'Download resume',
  'Contact Ritesh',
];

export function resolveAssistantQuery(rawQuery: string): AssistantResponse {
  const q = rawQuery.trim().toLowerCase();

  if (q.includes('rvc') || q.includes('strongest') || q.includes('saas') || q.includes('flagship') || q.includes('restaurant')) {
    return {
      text: 'Ritesh’s flagship solo project is RVC (2026)—a multi-tenant SaaS platform designed for small businesses, starting with Restaurant OS. Built end to end with Next.js, TypeScript, Tailwind CSS, Supabase/PostgreSQL, Vitest, and Playwright, it includes 3-step onboarding, QR table ordering with live order states, a Kitchen Display System, GST billing, and a Super-Admin console. Additional verticals like gym, school, and property management are on the future roadmap.',
      actions: [
        { label: 'Explore RVC Showcase', sectionId: 'flagship-rvc' },
        { label: 'Open Live Demo', href: 'https://rvc-beta.netlify.app/' },
        { label: 'View GitHub Repo', href: 'https://github.com/RiteshChaturvedi07/RVC' },
      ],
    };
  }

  if (q.includes('sih') || q.includes('hackathon') || q.includes('aeropulse') || q.includes('metro') || q.includes('dmrc') || q.includes('esp32')) {
    return {
      text: 'At Smart India Hackathon 2024 (Hardware Edition Grand Finale at MIT-ADT University, Pune, Dec 11–15, 2024), Ritesh and Team Soul built AeroPulse for DMRC/MoHUA problem statement SIH1583 (Metro Tunnel Booster Fan condition-based monitoring). Ritesh specifically handled sensor calibration (RPM, vibration, sound, gas, IR/fire, temperature, humidity), ESP32 networking, PHP/MySQL storage, the 2–3s live web dashboard with hazard alerts, and integrating his teammates’ ML fault-prediction model into the web portal. Note: They were national Grand Finalists (not winners, and the prototype was not commercially deployed by DMRC).',
      actions: [
        { label: 'Inspect AeroPulse Console', sectionId: 'flagship-aeropulse' },
        { label: 'View SIH Certificate', sectionId: 'achievements' },
      ],
    };
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('language') || q.includes('python') || q.includes('react') || q.includes('next')) {
    return {
      text: 'Ritesh’s primary working stack includes TypeScript, JavaScript, React, Next.js, Tailwind CSS, Node.js, REST APIs, PostgreSQL, Supabase, Python, Vitest, and Playwright. He also has applied project experience with OpenCV, TensorFlow/Keras, MediaPipe, Flask, PHP, MySQL, Java (Android OCR), and ESP32/Arduino hardware integration.',
      actions: [{ label: 'Open Interactive Stack Explorer', sectionId: 'skills' }],
    };
  }

  if (q.includes('freelance') || q.includes('client') || q.includes('service') || q.includes('hire') || q.includes('work with')) {
    return {
      text: 'Since January 2023, Ritesh has independently delivered 5+ freelance web applications and database solutions for students and small businesses—owning requirements, relational database design, frontend/backend development, testing, and cloud deployment. He is open to software engineering roles (Hyderabad, Bengaluru, Pune, Gurgaon, Remote/Hybrid) as well as freelance product builds.',
      actions: [
        { label: 'View Freelance & Services', sectionId: 'freelance' },
        { label: 'Go to Contact Section', sectionId: 'contact' },
      ],
    };
  }

  if (q.includes('resume') || q.includes('cv') || q.includes('download')) {
    return {
      text: 'You can directly view or download Ritesh Chaturvedi’s actual resume PDF right here.',
      actions: [
        { label: 'Download Resume PDF', href: './documents/Ritesh_Chaturvedi_Resume.pdf' },
        { label: 'View Experience Section', sectionId: 'experience' },
      ],
    };
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('linkedin') || q.includes('github') || q.includes('reach')) {
    return {
      text: 'You can reach Ritesh at chaturvediritesh07@gmail.com or +91-9754647003, or connect on LinkedIn and GitHub. He is based in Ambikapur, Chhattisgarh, India, and open to opportunities in Hyderabad, Bengaluru, Pune, Gurgaon, and remote roles.',
      actions: [
        { label: 'Jump to Contact & Globe', sectionId: 'contact' },
        { label: 'Open GitHub', href: 'https://github.com/RiteshChaturvedi07' },
        { label: 'Open LinkedIn', href: 'https://www.linkedin.com/in/ritesh-chaturvedi-050121221' },
      ],
    };
  }

  if (q.includes('education') || q.includes('college') || q.includes('degree') || q.includes('btech') || q.includes('diploma') || q.includes('cpi')) {
    return {
      text: 'Ritesh graduated in 2026 with a B.Tech in Computer Science and Engineering from Bhilai Institute of Technology, Durg (CPI 7.15/10). Prior to that, he completed a Diploma in Computer Science and Engineering at Government Polytechnic, Ambikapur (CSVTU, 2019–2022) with 81.23% (First Division with Distinction).',
      actions: [
        { label: 'View Education Record', sectionId: 'education' },
        { label: 'Explore Full Journey', sectionId: 'journey' },
      ],
    };
  }

  if (q.includes('lead') || q.includes('csa') || q.includes('vice president') || q.includes('ojas') || q.includes('community')) {
    return {
      text: 'Ritesh served as Vice President of the Computer Science Association at BIT Durg from February 2023 to October 2024, leading a departmental community of 200+ students and organizing blind coding contests, workshops, cybersecurity seminars, and gaming events. He also served on the core organizing team for OJAS 2024.',
      actions: [{ label: 'View Leadership & Community', sectionId: 'leadership' }],
    };
  }

  if (q.includes('about') || q.includes('who') || q.includes('ritesh') || q.includes('journey') || q.includes('story')) {
    return {
      text: 'Ritesh Chaturvedi is a B.Tech CSE (2026) Software Engineer, Full Stack Developer, and independent Product Builder. His curiosity started in 2017–2018 with a pure HTML school exhibition site, grew through a Distinction Diploma and hands-on IoT/AI builds, reached the Smart India Hackathon 2024 Grand Finale, and culminated in solo-building RVC—a deployed multi-tenant SaaS platform.',
      actions: [
        { label: 'Read Full Story', sectionId: 'about' },
        { label: 'Walk the 14-Chapter Timeline', sectionId: 'journey' },
      ],
    };
  }

  if (q.includes('project') || q.includes('archive') || q.includes('attendance') || q.includes('plate') || q.includes('canvas') || q.includes('tiffin') || q.includes('notice')) {
    return {
      text: 'Ritesh’s archive includes 12 documented projects across SaaS, IoT, Computer Vision, Android OCR, and Full-Stack Web—including RVC, AeroPulse, Attendance & Engagement Monitor, Automated Number Plate Detection, AI Hand-Gesture Virtual Canvas, HomeTiffin, Digital Notice Board, and Android Text Scanner.',
      actions: [
        { label: 'Browse 3D Project Showcase', sectionId: 'projects' },
        { label: 'Search Complete Archive', sectionId: 'archive' },
      ],
    };
  }

  return {
    text: 'I can only answer based on Ritesh’s verified portfolio facts—including his background, RVC SaaS platform, AeroPulse SIH 2024 project, 12-project archive, technical skills, education, freelance experience, certificates, and contact details. That specific detail is not listed in the verified profile data; try one of the topics below or reach out to Ritesh directly.',
    actions: [
      { label: 'Explore Projects', sectionId: 'projects' },
      { label: 'Contact Ritesh', sectionId: 'contact' },
    ],
  };
}
