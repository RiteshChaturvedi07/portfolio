export type ProjectCategory =
  | 'Full Stack'
  | 'SaaS'
  | 'AI & Computer Vision'
  | 'IoT & Embedded Systems'
  | 'Mobile Applications'
  | 'Web Applications';

export type OwnershipLabel =
  | 'Solo-built'
  | 'Team project — individual contribution'
  | 'Technical assignment';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  year: string;
  tagline: string;
  ownership: OwnershipLabel;
  ownershipDetail: string;
  categories: ProjectCategory[];
  featured: boolean;
  flagship?: boolean;
  overview: string;
  problem: string;
  solution: string;
  myContribution: string[];
  challenges: string[];
  outcome: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  unavailableReason?: string;
  disclaimer?: string;
  visualAccent: 'saas' | 'iot' | 'vision' | 'gesture' | 'mobile' | 'web' | 'bot' | 'archive';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rvc',
    index: '01',
    title: 'RVC — Multi-Tenant Business Software Platform',
    shortTitle: 'RVC SaaS',
    year: '2026',
    tagline: 'End-to-end multi-tenant SaaS ecosystem starting with Restaurant OS.',
    ownership: 'Solo-built',
    ownershipDetail: 'Independently designed, developed, tested, and deployed end to end.',
    categories: ['SaaS', 'Full Stack', 'Web Applications'],
    featured: true,
    flagship: true,
    overview:
      'RVC is an independently built multi-tenant software platform designed to give small businesses—especially in Tier-2 and Tier-3 Indian cities—dedicated, industry-specific software through a single onboarding workflow. Its first implemented vertical is Restaurant OS, with additional verticals on the future roadmap.',
    problem:
      'Small businesses often rely on fragmented spreadsheets, manual paper workflows, or expensive enterprise suites ill-suited for local operations.',
    solution:
      'Built a unified multi-tenant SaaS architecture with 3-step business onboarding, a customer QR table-ordering web app, a real-time Restaurant Admin Workspace with Kitchen Display System, and a platform-wide Super-Admin Console.',
    myContribution: [
      'Designed multi-tenant PostgreSQL schemas, authentication, and Supabase Realtime order synchronization',
      'Built 3-step onboarding (vertical selection, business/owner details, plan selection)',
      'Implemented Restaurant OS customer QR ordering with live tracking (Placed → Cooking → Ready → Served → Settled), call waiter, and bill requests',
      'Built Restaurant Admin Workspace: Kitchen Display, Table & Printable QR Cards, Menu Builder (variants, dietary tags, CSV import, AI menu scan), GST billing, promos, inventory, reviews, analytics, finance, and staff',
      'Built Super-Admin Console: tenant filters, impersonate, freeze, subscription extension, UPI payment verification queue, and auditable CSV activity logs',
      'Authored Vitest unit tests and Playwright E2E tests; deployed on Netlify and tested with real users',
    ],
    challenges: [
      'Designing a clean multi-tenant data model capable of supporting future industry verticals beyond restaurants',
      'Synchronizing real-time order state changes reliably between diner devices, kitchen screens, and billing desks',
      'Testing full end-to-end customer-to-kitchen workflows across multiple user roles',
    ],
    outcome:
      'Live beta deployed on Netlify with real-user testing completed; ongoing independent product development.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Supabase Auth',
      'Supabase Realtime',
      'Vitest',
      'Playwright',
      'pnpm',
      'Netlify',
    ],
    githubUrl: 'https://github.com/RiteshChaturvedi07/RVC',
    liveUrl: 'https://rvc-beta.netlify.app/',
    visualAccent: 'saas',
  },
  {
    id: 'aeropulse',
    index: '02',
    title: 'AeroPulse — Metro Tunnel Booster Fan Monitoring',
    shortTitle: 'AeroPulse IoT',
    year: '2024',
    tagline: 'Condition-based industrial IoT monitoring for DMRC tunnel fans (SIH 2024 Grand Finalist).',
    ownership: 'Team project — individual contribution',
    ownershipDetail:
      'Team Soul (SIH 2024 Hardware Edition). My role: sensors, ESP32 networking, PHP/MySQL backend, live dashboard, and ML model web integration. Teammates built the ML model.',
    categories: ['IoT & Embedded Systems', 'Full Stack', 'AI & Computer Vision'],
    featured: true,
    flagship: true,
    overview:
      'Developed for Smart India Hackathon 2024 (Problem Statement SIH1583 — Delhi Metro Rail Corporation Ltd. / Ministry of Housing & Urban Affairs). AeroPulse is an IoT + web + ML prototype for condition-based maintenance of metro tunnel booster fans.',
    problem:
      'Metro tunnel booster fans require periodic manual inspections involving high manpower, operational cost, and delayed fault detection.',
    solution:
      'Combined multi-sensor ESP32 monitoring nodes with a PHP/MySQL telemetry pipeline, a web dashboard refreshing every 2–3 seconds with hazard alerts, and an integrated teammate-developed ML fault-prediction model.',
    myContribution: [
      'Calibrated and integrated 7 sensor channels: RPM, vibration, sound, gas, IR/fire, temperature, and humidity',
      'Configured ESP32 inter-device communication and hardware-to-gateway server payloads',
      'Built PHP data ingestion and MySQL relational storage for live telemetry',
      'Developed the live web monitoring dashboard refreshing every 2–3 seconds with abnormal-value hazard alerts',
      'Integrated the teammate-developed machine learning prediction model into the web portal',
    ],
    challenges: [
      'Calibrating multiple heterogeneous industrial sensors reliably on embedded hardware under hackathon constraints',
      'Maintaining stable ESP32-to-server communication and low-latency 2–3 second dashboard updates',
      'Bridging Python/ML model outputs cleanly into a PHP/MySQL monitoring portal',
    ],
    outcome:
      'Selected as a National Grand Finalist and presented the working hardware-software prototype at MIT-ADT University, Pune (11–15 December 2024). Prototype only—not commercially deployed by DMRC.',
    technologies: ['ESP32', 'IoT Sensors', 'PHP', 'MySQL', 'HTML/CSS/JS', 'ML Web Integration'],
    unavailableReason: 'Private team hackathon codebase (repository not publicly published)',
    visualAccent: 'iot',
  },
  {
    id: 'attendance-monitor',
    index: '03',
    title: 'Attendance & Engagement Monitoring System',
    shortTitle: 'Attendance Vision',
    year: '2025',
    tagline: 'Automated classroom face-recognition attendance with experimental expression logging.',
    ownership: 'Solo-built',
    ownershipDetail: 'Independently engineered full Python, Flask, OpenCV, and Keras application.',
    categories: ['AI & Computer Vision', 'Full Stack'],
    featured: true,
    overview:
      'A computer-vision web application that automates student attendance via facial recognition while experimenting with facial-expression classification as an observational engagement proxy, storing deduplicated timestamped CSV logs.',
    problem:
      'Manual classroom roll-calls consume lecture time and produce fragmented attendance spreadsheets.',
    solution:
      'Built a Flask and OpenCV workflow supporting student registration, face dataset capture, live recognition with duplicate-entry prevention, TensorFlow/Keras expression classification, and automated CSV exports.',
    myContribution: [
      'Built end-to-end student registration and face dataset collection pipeline',
      'Implemented live face recognition with duplicate-attendance guards and timestamped CSV logging',
      'Integrated a TensorFlow/Keras facial-expression classifier into the Flask interface',
    ],
    challenges: [
      'Handling varying classroom lighting and preventing duplicate attendance writes per session',
      'Balancing real-time webcam inference speed across both recognition and expression models',
    ],
    outcome: 'Functional solo computer-vision web application with complete source code on GitHub.',
    technologies: ['Python', 'OpenCV', 'Flask', 'TensorFlow', 'Keras', 'CSV Data Management'],
    githubUrl: 'https://github.com/RiteshChaturvedi07/Attendance-and-engagement-monitoring-system-',
    disclaimer:
      'Note: Facial-expression classification is an experimental engagement proxy and does not reliably measure a student’s internal emotions, attention, or learning ability.',
    visualAccent: 'vision',
  },
  {
    id: 'number-plate',
    index: '04',
    title: 'Automated Number Plate Detection',
    shortTitle: 'Plate Detection',
    year: '2025',
    tagline: 'Computer-vision vehicle license plate detection with structured CSV record logging.',
    ownership: 'Solo-built',
    ownershipDetail: 'Independently implemented Python and OpenCV detection and logging pipeline.',
    categories: ['AI & Computer Vision'],
    featured: true,
    overview:
      'A Python and OpenCV computer-vision application that locates and extracts vehicle registration plates from images or video streams and records detections into timestamped CSV logs.',
    problem:
      'Manual vehicle entry logging at campuses and parking facilities is slow and prone to transcription errors.',
    solution:
      'Implemented image preprocessing, contour/plate localization, text extraction, and automatic CSV logging for repeatable vehicle tracking.',
    myContribution: [
      'Implemented the complete OpenCV image/video ingestion and plate detection pipeline',
      'Added automated structured CSV record logging for detected plates',
    ],
    challenges: [
      'Managing plate skew, glare, and contrast variations across image and video frames',
    ],
    outcome:
      'Working solo prototype published on GitHub. (Developer-observed test accuracy of ~96% on local samples; not independently benchmarked.)',
    technologies: ['Python', 'OpenCV', 'Computer Vision', 'CSV Logging'],
    githubUrl: 'https://github.com/RiteshChaturvedi07/Automated-number-plate-detection',
    visualAccent: 'vision',
  },
  {
    id: 'air-canvas',
    index: '05',
    title: 'AI Hand-Gesture Virtual Canvas',
    shortTitle: 'Air Canvas ML',
    year: '2023 – 2024',
    tagline: 'Touchless mid-air drawing controlled by real-time 21-point hand landmark tracking.',
    ownership: 'Solo-built',
    ownershipDetail: 'Independently built in Python using OpenCV and MediaPipe.',
    categories: ['AI & Computer Vision'],
    featured: true,
    overview:
      'An interactive computer-vision canvas enabling users to sketch, switch colors, and clear drawings in mid-air using natural hand gestures captured via webcam—without touching a screen or mouse.',
    problem:
      'Exploring intuitive human-computer interaction beyond keyboards and touchscreens using standard consumer webcams.',
    solution:
      'Used MediaPipe’s 21 hand landmarks to distinguish single-finger drawing mode from two-finger selection mode, overlaying smooth real-time strokes onto an OpenCV canvas.',
    myContribution: [
      'Implemented MediaPipe hand tracking, finger-state gesture logic, color toolbar hit-testing, and canvas compositing',
    ],
    challenges: [
      'Reducing stroke jitter from hand micro-movements and cleanly separating navigation vs. drawing gestures',
    ],
    outcome: 'Published open-source interactive ML canvas project on GitHub.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'Hand Landmark Detection'],
    githubUrl: 'https://github.com/RiteshChaturvedi07/Air-Canva-using-ML',
    visualAccent: 'gesture',
  },
  {
    id: 'hometiffin',
    index: '06',
    title: 'HomeTiffin — Hyperlocal Home Food Platform',
    shortTitle: 'HomeTiffin',
    year: '2025',
    tagline: 'Hyperlocal web platform connecting students and professionals with home-cooked meal providers.',
    ownership: 'Solo-built',
    ownershipDetail: 'Independently designed and built with React, Node.js, and AI-assisted development workflows.',
    categories: ['Full Stack', 'Web Applications'],
    featured: true,
    overview:
      'A working web application concept created to bridge students and working individuals with local home-cooked tiffin kitchens through clear menus, discovery, and ordering flows.',
    problem:
      'Students living away from home often struggle to find reliable, affordable, hygienic home-style meal services nearby.',
    solution:
      'Built a clean React and Node.js web platform organizing local meal providers, tiffin plans, and intuitive discovery flows.',
    myContribution: [
      'Designed the product flow, responsive frontend interface, and Node.js backend integration using modern AI-assisted development tooling',
    ],
    challenges: [
      'Structuring simple, trust-building discovery UX for hyperlocal meal subscriptions',
    ],
    outcome: 'Working web application concept published on GitHub.',
    technologies: ['React', 'Node.js', 'JavaScript', 'Google AI Studio', 'AI-Assisted Dev'],
    githubUrl: 'https://github.com/RiteshChaturvedi07/hometiffin---hyper-local-home-food',
    visualAccent: 'web',
  },
  {
    id: 'digital-notice-board',
    index: '07',
    title: 'Digital Notice Board',
    shortTitle: 'Notice Board',
    year: '2022',
    tagline: 'Centralized college notice management & auto-rotating display system built solo in one week.',
    ownership: 'Team project — individual contribution',
    ownershipDetail:
      'Independently wrote 100% of the application code in roughly one week; nine teammates contributed project documentation.',
    categories: ['Full Stack', 'Web Applications'],
    featured: false,
    overview:
      'My first complete database-backed software system, built for my Diploma CSE final year to replace physical paper notice boards with a centrally managed digital display.',
    problem:
      'Paper college notices were slow to distribute, hard to update across departments, and frequently missed by students.',
    solution:
      'Learned PHP, MySQL, Bootstrap, and XAMPP from scratch to build authenticated teacher notice CRUD (supporting images and PDFs) feeding an automatically rotating full-screen display board.',
    myContribution: [
      'Wrote the entire application codebase solo—authentication, notice creation/edit/delete, PDF & image uploads, MySQL schema, and auto-sliding multi-monitor display view',
    ],
    challenges: [
      'Learning PHP, Apache/XAMPP, and relational MySQL integration rapidly to ship a complete working system within a one-week core sprint',
    ],
    outcome: 'Successfully presented for Diploma CSE final year (graduated with 81.23% Distinction) and published on GitHub.',
    technologies: ['PHP', 'MySQL', 'Bootstrap', 'HTML', 'CSS', 'JavaScript', 'XAMPP / Apache'],
    githubUrl: 'https://github.com/RiteshChaturvedi07/Notice-Board',
    visualAccent: 'web',
  },
  {
    id: 'text-scanner',
    index: '08',
    title: 'Medicine Detection / Android Text Scanner',
    shortTitle: 'Android OCR',
    year: '2023',
    tagline: 'Camera-based OCR module extracting printed text from medicine packaging on Android.',
    ownership: 'Team project — individual contribution',
    ownershipDetail:
      'Team Android application. My contribution: Java camera OCR & Google text recognition extraction module; teammates built other modules and documentation.',
    categories: ['Mobile Applications', 'AI & Computer Vision'],
    featured: false,
    overview:
      'A collaborative Android mobile application designed to scan medicine packaging and extract readable label text via on-device camera OCR.',
    problem:
      'Small printed typography on medicine strips is difficult to read quickly or search accurately by hand.',
    solution:
      'Integrated camera capture and Google text-recognition APIs in Java to reliably scan and return structured packaging text.',
    myContribution: [
      'Built the camera-based OCR and text extraction module in Java using Android Studio and Google text recognition',
    ],
    challenges: [
      'Handling curved reflective foil medicine strips and small typography during mobile camera capture',
    ],
    outcome: 'Completed team Android project with OCR module repository published on GitHub.',
    technologies: ['Java', 'Android Studio', 'Google Text Recognition OCR', 'Mobile Camera API'],
    githubUrl: 'https://github.com/RiteshChaturvedi07/TextScannerApp-Android',
    visualAccent: 'mobile',
  },
  {
    id: 'college-chatbot',
    index: '09',
    title: 'College Q&A Chatbot',
    shortTitle: 'Campus Chatbot',
    year: '2024',
    tagline: 'Conversational web assistant answering BIT Durg student queries from public college info.',
    ownership: 'Solo-built',
    ownershipDetail: 'Independently created web interface and college knowledge pipeline.',
    categories: ['AI & Computer Vision', 'Web Applications'],
    featured: false,
    overview:
      'A dedicated conversational web assistant built for BIT Durg students that answers campus, department, and general academic questions using publicly available college website data.',
    problem:
      'New and current students frequently navigate multiple nested college web pages to find routine academic and campus information.',
    solution:
      'Collected public institutional information into a structured knowledge base exposed through a clean conversational web interface.',
    myContribution: [
      'Designed the web-based chat UI and structured the college-specific public knowledge pipeline',
    ],
    challenges: [
      'Organizing unstructured public college web pages into concise, reliable answers',
    ],
    outcome: 'Delivered as an independent campus utility project in 2024.',
    technologies: ['Web Technologies', 'Knowledge Base Pipeline', 'JavaScript', 'HTML/CSS'],
    unavailableReason: 'Original source repository unavailable',
    visualAccent: 'bot',
  },
  {
    id: 'movie-ticket-booking',
    index: '10',
    title: 'Movie Ticket Booking System',
    shortTitle: 'Ticket Booking',
    year: '2022',
    tagline: 'Dual-login customer booking & theatre management web application in PHP and MySQL.',
    ownership: 'Team project — individual contribution',
    ownershipDetail: 'Independently implemented the full software codebase; teammates contributed documentation.',
    categories: ['Full Stack', 'Web Applications'],
    featured: false,
    overview:
      'A relational database-backed movie booking application built during early B.Tech featuring distinct portals for moviegoers and theatre administrators.',
    problem:
      'Understanding multi-role authentication and relational booking state transitions in a real web application.',
    solution:
      'Built separate customer and theatre-management authentication flows, movie/showtime catalog management, and booking persistence backed by MySQL.',
    myContribution: [
      'Implemented both customer and theatre-admin modules, MySQL database schema, and booking workflows independently',
    ],
    challenges: [
      'Separating role-based access control cleanly between theatre managers and booking customers',
    ],
    outcome: 'Completed early B.Tech software engineering project.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'XAMPP'],
    unavailableReason: 'Original source repository is no longer available',
    visualAccent: 'web',
  },
  {
    id: 'website-clone',
    index: '11',
    title: 'Website Recreation — 48h Technical Assignment',
    shortTitle: '48h Web Build',
    year: '2026',
    tagline: 'Rapid pixel-accurate responsive website recreation delivered within a 48-hour deadline.',
    ownership: 'Technical assignment',
    ownershipDetail: 'Solo-built independently under a strict 48-hour technical evaluation sprint.',
    categories: ['Web Applications'],
    featured: false,
    overview:
      'An independent frontend engineering assignment demonstrating rapid execution, responsive layout fidelity, and clean component structure under a tight 48-hour turnaround.',
    problem:
      'Reproduce a complete multi-section responsive commercial website cleanly within 48 hours.',
    solution:
      'Structured reusable layout sections, responsive styling, and clean asset organization to deliver on schedule.',
    myContribution: [
      'Full independent UI implementation, responsive styling, and deployment within 48 hours',
    ],
    challenges: [
      'Balancing visual accuracy and mobile responsiveness under strict time constraints',
    ],
    outcome: 'Completed and submitted on schedule with public source code on GitHub.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    githubUrl: 'https://github.com/RiteshChaturvedi07/puppy.instabizweb.com',
    visualAccent: 'archive',
  },
  {
    id: 'seven-wonders',
    index: '12',
    title: 'Seven Wonders of the World',
    shortTitle: 'Seven Wonders',
    year: '2017 – 2018',
    tagline: 'My very first HTML website—built in school for Montfort School’s Spectrum exhibition.',
    ownership: 'Solo-built',
    ownershipDetail: 'Created independently in Classes 9–10 using pure HTML.',
    categories: ['Web Applications'],
    featured: false,
    overview:
      'An educational multi-page HTML site showcasing the Seven Wonders of the World for Montfort School’s Spectrum 2018 annual exhibition—the spark that started my entire engineering path.',
    problem:
      'Presenting historical monuments interactively for a school computer exhibition with zero prior programming background.',
    solution:
      'Self-learned core HTML tags, links, headings, and image layouts to build a navigable browser showcase.',
    myContribution: [
      'Authored all HTML pages and exhibition presentation independently',
    ],
    challenges: [
      'First encounter with web markup, file paths, and browser rendering',
    ],
    outcome: 'Exhibited at Spectrum 2018 (Montfort School, Ambikapur) and launched my journey into software.',
    technologies: ['HTML'],
    unavailableReason: 'Original 2018 school files are no longer archived',
    visualAccent: 'archive',
  },
];
