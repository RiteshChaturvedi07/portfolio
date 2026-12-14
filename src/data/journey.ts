export interface JourneyChapter {
  id: string;
  chapterNumber: string;
  year: string;
  title: string;
  subtitle: string;
  institution?: string;
  story: string[];
  technologies: string[];
  projects?: { name: string; projectId?: string; github?: string }[];
  achievement?: string;
  certificateId?: string;
  visualType:
    | 'html-reconstruction'
    | 'foundation'
    | 'constellation'
    | 'iot-circuit'
    | 'notice-board'
    | 'btech-start'
    | 'leadership'
    | 'exploded-hardware'
    | 'hand-canvas'
    | 'community-bot'
    | 'sih-flagship'
    | 'ai-systems'
    | 'rvc-saas'
    | 'future-circuit';
  expandableDetails?: string[];
}

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'ch-01',
    chapterNumber: '01',
    year: '2017 – 2018',
    title: 'The First Line of Code',
    subtitle: 'Where curiosity met the browser',
    institution: 'Montfort School, Ambikapur',
    story: [
      'During Classes 9–10, I created my very first website about the Seven Wonders of the World using pure HTML for the annual school exhibition.',
      'Seeing plain text tags transform into an interactive page that classmates and teachers could explore sparked a lasting fascination with software engineering.',
    ],
    technologies: ['HTML'],
    projects: [{ name: 'Seven Wonders of the World Website', projectId: 'seven-wonders' }],
    achievement: 'Participated in Spectrum 2018 — Montfort School Annual Exhibition (Computer)',
    certificateId: 'spectrum-2018',
    visualType: 'html-reconstruction',
    expandableDetails: [
      'Original source code is no longer archived; the interactive preview shown here is a clean visual reconstruction demonstrating how simple HTML tags shaped my earliest work.',
    ],
  },
  {
    id: 'ch-02',
    chapterNumber: '02',
    year: '2019 – 2020',
    title: 'Building the Foundation',
    subtitle: 'Entering formal computer science education',
    institution: 'Government Polytechnic, Ambikapur (CSVTU Bhilai)',
    story: [
      'After qualifying through the PPT entrance examination, I joined the Diploma in Computer Science and Engineering program affiliated with Chhattisgarh Swami Vivekanand Technical University.',
      'I began studying core programming, computer fundamentals, operating systems, electronics, and web development—developing a dual curiosity for both software logic and physical hardware.',
    ],
    technologies: ['C', 'Computer Fundamentals', 'Operating Systems', 'Basic Electronics', 'HTML', 'CSS'],
    visualType: 'foundation',
  },
  {
    id: 'ch-03',
    chapterNumber: '03',
    year: '2020 – 2021',
    title: 'Learning Beyond the Classroom',
    subtitle: 'Independent multi-disciplinary exploration during COVID-19',
    story: [
      'During the COVID-19 lockdown, I turned extra time at home into an intensive self-directed exploration far beyond the standard syllabus.',
      'I explored multiple programming languages, core CS theory, Linux and system maintenance, networking, cybersecurity fundamentals, and creative digital tools—building broad technical fluency through hands-on experimentation.',
    ],
    technologies: [
      'C',
      'C++',
      'Python',
      'Java',
      'JavaScript',
      'Linux',
      'DBMS',
      'Networking',
      'Cybersecurity Fundamentals',
      'Adobe Photoshop',
      'Multimedia',
    ],
    visualType: 'constellation',
    expandableDetails: [
      'Self-directed & academic exploration included: C, C++, Python, Java, JavaScript, HTML, CSS, Batch scripting; Data Structures, OOP, OS, DBMS, Computer Architecture, Microprocessors, Networking, Cloud Computing; Linux, BIOS, Troubleshooting, Digital Electronics, Ethical Hacking fundamentals; Photoshop, Video Editing, and Animation.',
    ],
  },
  {
    id: 'ch-04',
    chapterNumber: '04',
    year: '2021',
    title: 'Connecting Software to the Physical World',
    subtitle: 'First steps into IoT, microcontrollers, and certifications',
    institution: 'CSVTU — Centre for Skill Development & Informal Education',
    story: [
      'Completed formal online training in Basics of Internet of Things (IoT) from 23 July to 23 August 2021, earning a B+ grade.',
      'Explored Arduino programming, sensor interfacing, hardware logic, and circuit simulation in Tinkercad alongside foundational assessments in Python, AI, Photoshop, and Ethical Hacking.',
    ],
    technologies: ['Arduino', 'IoT Fundamentals', 'Sensors', 'Tinkercad', 'Python'],
    achievement: 'CSVTU IoT Training (B+ Grade) · Python Quiz Competition (100% score)',
    certificateId: 'csvtu-iot',
    visualType: 'iot-circuit',
    expandableDetails: [
      'Additional 2021 learning milestones: Quick Learner Python Quiz (100% passing score), Getting Started with Python, Artificial Intelligence Quiz, Adobe Photoshop Quiz, and Ethical Hacking Quiz (Itronix Solutions).',
    ],
  },
  {
    id: 'ch-05',
    chapterNumber: '05',
    year: '2022',
    title: 'My First Complete Software System',
    subtitle: 'Shipping a full database-backed college application solo',
    institution: 'Government Polytechnic, Ambikapur',
    story: [
      'For my final-year diploma project—originating from a faculty idea to display college notices digitally—I worked in a team of ten students where nine teammates handled documentation and I independently wrote the entire codebase.',
      'I learned PHP, Bootstrap, XAMPP, Apache, MySQL, and phpMyAdmin on the fly, delivering the core working system in roughly one week and graduating with 81.23% (First Division with Distinction).',
    ],
    technologies: ['PHP', 'MySQL', 'Bootstrap', 'HTML', 'CSS', 'JavaScript', 'XAMPP / Apache'],
    projects: [
      {
        name: 'Digital Notice Board',
        projectId: 'digital-notice-board',
        github: 'https://github.com/RiteshChaturvedi07/Notice-Board',
      },
    ],
    achievement: 'Diploma CSE completed · 81.23% Aggregate · First Division with Distinction',
    visualType: 'notice-board',
  },
  {
    id: 'ch-06',
    chapterNumber: '06',
    year: '2022',
    title: 'The Next Level',
    subtitle: 'Starting B.Tech CSE and deepening full-stack foundations',
    institution: 'Bhilai Institute of Technology, Durg',
    story: [
      'Admitted to B.Tech in Computer Science and Engineering at BIT Durg through engineering counselling.',
      'Expanded into Data Structures & Algorithms, Python/Django, Operating Systems, Git/GitHub, and independently coded a dual-role Movie Ticket Booking System with PHP and MySQL.',
    ],
    technologies: ['DSA', 'Python', 'Django', 'PHP', 'MySQL', 'Git & GitHub', 'JavaScript'],
    projects: [{ name: 'Movie Ticket Booking System', projectId: 'movie-ticket-booking' }],
    visualType: 'btech-start',
    expandableDetails: [
      'Built separate customer and theatre-management authentication, movie catalog CRUD, and ticket booking workflows. Original repository is no longer available.',
    ],
  },
  {
    id: 'ch-07',
    chapterNumber: '07',
    year: '2023',
    title: 'Learning to Lead',
    subtitle: 'Vice President, Computer Science Association',
    institution: 'BIT Durg · Feb 2023 – Oct 2024',
    story: [
      'Elected Vice President of the Computer Science Association, coordinating a departmental community of over 200 students.',
      'Organized blind coding competitions, cybersecurity awareness sessions, technical workshops, BGMI tournaments, and creative student events—learning delegation, communication, and execution under pressure.',
    ],
    technologies: ['Event Coordination', 'Community Leadership', 'Technical Workshops', 'Team Execution'],
    achievement: 'Led a 200+ student technical community · Started Freelance Web Development (Jan 2023)',
    visualType: 'leadership',
  },
  {
    id: 'ch-08',
    chapterNumber: '08',
    year: '2023',
    title: 'Engineering Beyond the Screen',
    subtitle: 'Hardware prototyping internship at BIT AICTE IDEA Lab',
    institution: 'BIT AICTE IDEA Lab · 5 June – 20 July 2023',
    story: [
      'Completed a hands-on vocational internship in Prototype Development, bridging software code with physical fabrication.',
      'Worked directly with ESP32, ESP8266, Arduino, sensor calibration, AutoCAD, G-code/M-code, CNC machines, laser cutters, 3D scanning & printing, and PCB design and fabrication.',
    ],
    technologies: ['ESP32', 'ESP8266', 'Arduino', 'PCB Fabrication', 'AutoCAD', '3D Printing', 'CNC & Laser'],
    achievement: 'Prototype Development Internship Certificate · BITSHINE 2023 Participation',
    certificateId: 'idea-lab-2023',
    visualType: 'exploded-hardware',
  },
  {
    id: 'ch-09',
    chapterNumber: '09',
    year: '2023 – 2024',
    title: 'Exploring Intelligent Interfaces',
    subtitle: 'Computer vision, hand tracking, and Android OCR',
    story: [
      'Stepped into applied AI and computer vision—building an independent Air Canvas application where hand landmarks detected via MediaPipe and OpenCV allow touchless drawing in mid-air.',
      'Also collaborated on a team Android Medicine Detection / Text Scanner application, where I implemented the Java camera OCR and text-extraction module.',
    ],
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'Java', 'Android Studio', 'Google OCR'],
    projects: [
      {
        name: 'AI Hand-Gesture Virtual Canvas',
        projectId: 'air-canvas',
        github: 'https://github.com/RiteshChaturvedi07/Air-Canva-using-ML',
      },
      {
        name: 'Medicine Detection / Android Text Scanner',
        projectId: 'text-scanner',
        github: 'https://github.com/RiteshChaturvedi07/TextScannerApp-Android',
      },
    ],
    visualType: 'hand-canvas',
  },
  {
    id: 'ch-10',
    chapterNumber: '10',
    year: '2024',
    title: 'Building for My Community',
    subtitle: 'College Q&A Chatbot & OJAS 2024 festival coordination',
    institution: 'BIT Durg',
    story: [
      'Built a web-based College Q&A Chatbot trained on publicly available BIT Durg website information to help students quickly find academic and campus answers.',
      'Simultaneously served on the core organizing team for OJAS 2024, coordinating painting, waste-to-craft, rangoli, and creative campus events while studying AI, data mining, and Linux.',
    ],
    technologies: ['Web Technologies', 'Data Pipeline', 'AI Foundations', 'Data Mining', 'Linux'],
    projects: [{ name: 'College Q&A Chatbot', projectId: 'college-chatbot' }],
    achievement: 'Core Team Organizer — OJAS 2024 College Festival',
    visualType: 'community-bot',
  },
  {
    id: 'ch-11',
    chapterNumber: '11',
    year: 'December 2024',
    title: 'From Campus to the National Stage',
    subtitle: 'Smart India Hackathon 2024 Grand Finalist — AeroPulse',
    institution: 'MIT-ADT University, Pune · Team Soul · PS ID SIH1583',
    story: [
      'Selected as a National Grand Finalist in Smart India Hackathon 2024 (Hardware Edition) for DMRC / Ministry of Housing & Urban Affairs problem statement SIH1583: Condition-Based Monitoring and Maintenance of Metro Tunnel Booster Fans.',
      'I engineered the sensor calibration (RPM, vibration, sound, gas, IR/fire, temperature, humidity), ESP32 inter-device communication, PHP & MySQL data pipeline, 2–3 second live monitoring dashboard with hazard alerts, and integrated our teammates’ machine learning fault-prediction model into the web portal.',
    ],
    technologies: ['ESP32 Mesh', 'IoT Sensors', 'PHP', 'MySQL', 'Live Dashboard', 'ML Web Integration'],
    projects: [{ name: 'AeroPulse — Metro Tunnel Fan Monitoring', projectId: 'aeropulse' }],
    achievement: 'Smart India Hackathon 2024 Grand Finalist (11–15 Dec 2024, Pune)',
    certificateId: 'sih-2024',
    visualType: 'sih-flagship',
    expandableDetails: [
      'Teammates built the machine learning prediction model; my responsibility spanned sensor integration, ESP32 networking, server/MySQL storage, live web dashboard alerts, and portal ML integration. Presented working prototype at the national Grand Finale (not commercially deployed by DMRC).',
    ],
  },
  {
    id: 'ch-12',
    chapterNumber: '12',
    year: '2025',
    title: 'Building Intelligent Systems',
    subtitle: 'Computer vision automation & hyperlocal web products',
    story: [
      'Independently shipped three distinct applications across computer vision and full-stack web: an Attendance & Engagement Monitoring System (OpenCV, Flask, TensorFlow/Keras), Automated Number Plate Detection with CSV logging, and HomeTiffin—a hyperlocal home-cooked food platform built with React and Node.js.',
    ],
    technologies: ['Python', 'OpenCV', 'Flask', 'TensorFlow / Keras', 'React', 'Node.js', 'AI-Assisted Dev'],
    projects: [
      {
        name: 'Attendance & Engagement Monitor',
        projectId: 'attendance-monitor',
        github: 'https://github.com/RiteshChaturvedi07/Attendance-and-engagement-monitoring-system-',
      },
      {
        name: 'Automated Number Plate Detection',
        projectId: 'number-plate',
        github: 'https://github.com/RiteshChaturvedi07/Automated-number-plate-detection',
      },
      {
        name: 'HomeTiffin — Hyperlocal Home Food',
        projectId: 'hometiffin',
        github: 'https://github.com/RiteshChaturvedi07/hometiffin---hyper-local-home-food',
      },
    ],
    visualType: 'ai-systems',
  },
  {
    id: 'ch-13',
    chapterNumber: '13',
    year: '2026',
    title: 'From Developer to Product Builder',
    subtitle: 'Solo-building RVC Multi-Tenant SaaS & completing B.Tech CSE',
    institution: 'B.Tech CSE Graduate · CPI 7.15/10',
    story: [
      'Designed, built, tested, and deployed RVC end-to-end—a multi-tenant SaaS platform crafted to give small businesses in Tier-2 and Tier-3 cities accessible, industry-specific software, launching with Restaurant OS, live QR ordering, Kitchen Display System, and a full Super-Admin console.',
      'Also completed an independent 48-hour technical assignment website recreation and graduated with a B.Tech in Computer Science and Engineering.',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vitest', 'Playwright', 'Netlify'],
    projects: [
      {
        name: 'RVC — Multi-Tenant SaaS Platform',
        projectId: 'rvc',
        github: 'https://github.com/RiteshChaturvedi07/RVC',
      },
      {
        name: 'Website Recreation (48h Assignment)',
        projectId: 'website-clone',
        github: 'https://github.com/RiteshChaturvedi07/puppy.instabizweb.com',
      },
    ],
    achievement: 'Deployed RVC Live Demo · Graduated B.Tech CSE (2026)',
    visualType: 'rvc-saas',
  },
  {
    id: 'ch-14',
    chapterNumber: '14',
    year: 'Present & Future',
    title: 'The Journey Continues',
    subtitle: 'The technologies will change. The curiosity won’t.',
    story: [
      'Focused on scalable full-stack engineering, SaaS architecture, backend systems, real-time web applications, AI-assisted engineering workflows, and expanding RVC alongside open engineering roles and freelance collaborations.',
    ],
    technologies: ['Full-Stack Systems', 'SaaS Architecture', 'Backend Engineering', 'Real-Time Apps', 'Automation'],
    visualType: 'future-circuit',
  },
];
