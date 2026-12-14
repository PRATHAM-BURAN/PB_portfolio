export type ProjectCategory =
  | 'All'
  | 'AI & Systems'
  | 'Full-Stack Web'
  | 'Tools & Utilities'
  | 'Hardware & IoT';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: string;
  role: string;
  description: string;
  problemStatement: string;
  proposedSolution: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  accentLabel: string;
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'AI & Systems',
  'Full-Stack Web',
  'Tools & Utilities',
  'Hardware & IoT',
];

export const projectsData: ProjectItem[] = [
  {
    id: 'bhoomirakshak',
    title: 'BhoomiRakshak',
    tagline: 'AI Landslide Early Warning & Geospatial Sentinel',
    category: 'AI & Systems',
    status: 'Deployed • SIH26001',
    role: 'Full-Stack & AI Systems Developer',
    description:
      "AI-based early warning and landslide risk monitoring system engineered for India's 8 North Eastern Region states (built for Smart India Hackathon 2026 — MDoNER).",
    problemStatement:
      'Hill and mountain corridors in Northeast India face sudden slope failures during intense rainfall, leaving district teams and citizens with fragmented telemetry and delayed alerts.',
    proposedSolution:
      'Built an institutional-grade platform combining real-time GIS risk mapping, ML-driven hazard predictions, and multi-channel alert dispatching (SMS, email, push) under a strict zero-mock-data policy.',
    features: [
      'Real-time GIS landslide risk mapping across 8 NER states',
      'Role-based portals for Admins, Field Officers, and Citizens',
      'Multi-channel alert dispatcher via WebSockets and Nodemailer',
      'Honest telemetry empty states backed by Supabase',
    ],
    technologies: ['React', 'Node.js', 'Express', 'WebSockets', 'Supabase', 'ML'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/BhoomiRakshak',
    liveUrl: 'https://bhoomi-rakshak-gamma.vercel.app',
    accentLabel: 'SIH 2026 • MDoNER',
  },
  {
    id: 'ai-route-agent',
    title: 'AI Smart Delivery Route Agent',
    tagline: 'Autonomous Pathfinding Across Pune & PCMC',
    category: 'AI & Systems',
    status: 'Completed',
    role: 'AI & Algorithm Developer',
    description:
      'Interactive AI routing application modeling a 36-location, 56-corridor Pune City & PCMC graph to benchmark A*, BFS, and DFS under live roadblock hazards.',
    problemStatement:
      'Static shortest-path demos fail to show how autonomous delivery agents adapt to real urban bottlenecks, flooded corridors, or sudden road closures.',
    proposedSolution:
      'Implemented an authentic weighted Pune road network with dynamic obstacle management and a real-time comparative benchmark evaluating path cost, hops, explored nodes, and runtime.',
    features: [
      'Authentic 36-node, 56-corridor Pune & PCMC road graph',
      'Side-by-side benchmark of A* (Euclidean heuristic), BFS, and DFS',
      'Real-time roadblock & traffic hazard presets (floods, core closures)',
      'Interactive Plotly graph visualization',
    ],
    technologies: ['Python', 'Streamlit', 'Plotly', 'A* Search', 'Graph Theory'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/AI-ROUTE-AGENT',
    accentLabel: 'Pathfinding AI',
  },
  {
    id: 'nobook',
    title: 'Nobook',
    tagline: 'Tactile Digital Notebook PWA',
    category: 'Full-Stack Web',
    status: 'Deployed',
    role: 'Creator & Full-Stack Engineer',
    description:
      'A tactile, archival-paper digital notebook web application built for stylus laptops, tablets, and desktops with physical 3D page turns and cloud sync.',
    problemStatement:
      'Most browser note-taking apps feel sterile and rigid, lacking natural stylus responsiveness, customizable paper formats, and offline-first reliability.',
    proposedSolution:
      'Engineered Pointer Events pressure-sensitive inking with bezier smoothing, realistic multi-leaf page physics, custom hardcover designs, and Firebase + IndexedDB sync.',
    features: [
      'Pressure-sensitive stylus & touch inking with palm rejection',
      'A4, A3, A5, B5, US Letter, and Square paper formats + templates',
      'Firebase Auth & Cloud Firestore paired with IndexedDB offline vault',
      'Installable Progressive Web App (PWA) with PDF export',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Firebase', 'IndexedDB', 'Tailwind CSS'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/nobook',
    liveUrl: 'https://nobook-pi.vercel.app',
    accentLabel: 'Tactile PWA',
  },
  {
    id: 'gas-leakage-system',
    title: 'Gas Leakage Management System',
    tagline: 'Diploma Capstone Safety & Alert System',
    category: 'Hardware & IoT',
    status: 'Diploma Project',
    role: 'Diploma Project Developer',
    description:
      'Gas leakage detection and safety management system built as my Diploma in Computer Engineering project at Yashwantrao Bhonsale Institute of Technology.',
    problemStatement:
      'Undetected gas leaks in kitchens, laboratories, or industrial spaces pose severe fire and health risks when manual inspection or delayed alerts fail.',
    proposedSolution:
      'Designed an automated gas leakage monitoring and management system that detects abnormal gas concentrations and triggers timely safety alerts and preventive responses.',
    features: [
      'Continuous gas leakage detection and threshold monitoring',
      'Automated safety warning and management workflow',
      'Engineered as a complete Diploma in Computer Engineering capstone project',
    ],
    technologies: ['Embedded Systems', 'Sensors & Automation', 'Safety Monitoring'],
    accentLabel: 'Diploma Project',
  },
  {
    id: 'mini-cnc-plotter',
    title: 'Mini CNC Plotter',
    tagline: 'Robotic Precision Plotting Competition Build',
    category: 'Hardware & IoT',
    status: 'Project Competition',
    role: 'Robotics & Hardware Builder',
    description:
      'Automated robotic Mini CNC Plotter designed and built for a technical project competition, converting digital designs into precise 2D mechanical plotting.',
    problemStatement:
      'Translating digital vector paths into accurate physical drawings requires synchronized multi-axis mechanical motion control.',
    proposedSolution:
      'Built a compact robotic CNC plotter prototype that interprets digital coordinate instructions to execute repeatable, automated 2D plotting.',
    features: [
      'Coordinated multi-axis robotic motion control',
      'Automated 2D plotting directly from digital toolpaths',
      'Compact competition-grade mechanical assembly',
    ],
    technologies: ['Robotics', 'CNC Motion Control', 'Embedded Hardware'],
    accentLabel: 'Robotics Competition',
  },
  {
    id: 'qrforge',
    title: 'QRForge',
    tagline: 'Privacy-First Client-Side QR Studio',
    category: 'Tools & Utilities',
    status: 'Deployed',
    role: 'Creator & Frontend Engineer',
    description:
      'Free, zero-tracking client-side QR code generator supporting URLs, Wi-Fi, vCards, and WhatsApp with custom logos, gradients, and 4K PNG/SVG exports.',
    problemStatement:
      'Many online QR generators gate vector downloads behind paywalls, inject tracking redirects, or store user data on remote servers.',
    proposedSolution:
      'Built a fast 100% browser-side QR studio using qr-code-styling and Framer Motion so every code is generated locally with instant high-resolution export.',
    features: [
      'Zero server-side tracking or storage — 100% client-side',
      'Supports URLs, Wi-Fi credentials, vCards, Email, and WhatsApp',
      'Custom brand logos, gradient presets, and corner styles',
      'Instant 4K PNG and crisp vector SVG export',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'SVG'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/qrforge',
    liveUrl: 'https://qrforge-delta.vercel.app',
    accentLabel: 'Zero-Tracking Tool',
  },
  {
    id: 'spendify',
    title: 'Spendify',
    tagline: 'Offline-First Android Finance & Wi-Fi Portal',
    category: 'Tools & Utilities',
    status: 'Completed',
    role: 'Android & Cloud Developer',
    description:
      'Personal finance and budget tracker built in Kotlin and Jetpack Compose with Room offline persistence, Firestore two-way sync, and a built-in Wi-Fi web portal.',
    problemStatement:
      'Personal finance trackers often break offline or lock users into mobile-only screens when reviewing monthly spreadsheets and reports.',
    proposedSolution:
      'Architected an offline-first Android app using Room + Coroutines synced to Firebase Firestore, paired with a local Node.js Wi-Fi web portal for desktop access and CSV/PDF/JSON export.',
    features: [
      'Clean Architecture with Jetpack Compose & Material 3',
      'Offline-first Room database + live Cloud Firestore sync',
      'Smart monthly category budgets with threshold alerts',
      'Integrated Node.js Wi-Fi web portal & CSV/PDF/JSON export',
    ],
    technologies: ['Kotlin', 'Jetpack Compose', 'Room DB', 'Firebase', 'Node.js'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/spendify',
    accentLabel: 'Android + Web',
  },
  {
    id: 'innovatehive',
    title: 'InnovateHive',
    tagline: 'Interactive 3D Agency Web Experience',
    category: 'Full-Stack Web',
    status: 'Deployed • InnovateHive Internship',
    role: 'Frontend & Webpage Development Intern (InnovateHive)',
    description:
      'Modern digital agency web platform built with Next.js 14, Three.js / React Three Fiber hexagonal lattice visuals, an interactive cost estimator, and HiveBot assistant.',
    problemStatement:
      'Service websites often rely on static templates that fail to demonstrate technical capability or help prospective clients scope timelines upfront.',
    proposedSolution:
      'Created an interactive WebGL hero lattice with mouse-damping parallax, a 4-step project estimator, and structured service case studies.',
    features: [
      'Real-time Three.js / React Three Fiber 3D WebGL hero canvas',
      'Interactive 4-step project cost & timeline estimator',
      'Floating HiveBot assistant widget & client case study showcases',
      'SEO OpenGraph & JSON-LD structured metadata',
    ],
    technologies: ['Next.js', 'TypeScript', 'Three.js', 'React Three Fiber', 'Framer Motion'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/innovatehive',
    liveUrl: 'https://innovatehive-three.vercel.app',
    accentLabel: '3D WebGL',
  },
  {
    id: 'prthm-fx',
    title: 'PRTHM FX Portfolio',
    tagline: 'Cinematic 3D Video Editing & Visual Storytelling',
    category: 'Full-Stack Web',
    status: 'Deployed',
    role: 'Creator, Editor & Web Developer',
    description:
      'Dedicated cinematic portfolio showcasing video editing, reels, aftermovies, color grading, and 3D VFX wrapped in an interactive Three.js & Framer Motion web experience.',
    problemStatement:
      'Traditional video portfolios feel flat and fail to convey the pacing, depth, and visual rhythm of editorial and VFX post-production work.',
    proposedSolution:
      'Built an interactive 3D showcase with Lenis smooth scrolling, Framer Motion transitions, and categorized Google Drive project vaults.',
    features: [
      'Interactive 3D rotational project showcase powered by Three.js',
      'Smooth Lenis scrolling and editorial motion transitions',
      'Categorized reels, aftermovies, short films & experimental edits',
    ],
    technologies: ['React', 'TypeScript', 'Three.js', 'Framer Motion', 'Lenis', 'Tailwind CSS'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/PRTHM-FX',
    liveUrl: 'https://prthm-fx.vercel.app',
    accentLabel: 'Creative Showcase',
  },
  {
    id: 'suyog-hospital',
    title: 'Suyog Hospital — Digital Legacy',
    tagline: 'Archival Medical Legacy Web Experience',
    category: 'Full-Stack Web',
    status: 'Deployed • InnovateHive Internship',
    role: 'Frontend & Webpage Development Intern (InnovateHive)',
    description:
      'Digital archive and virtual identity commemorating Suyog Hospital (Pune) and a lifetime of compassionate medical service and community care.',
    problemStatement:
      'Preserving decades of medical service, patient stories, and institutional heritage requires a respectful, editorial digital archive.',
    proposedSolution:
      'Crafted an archival web experience pairing serif editorial typography with subtle Three.js atmosphere and clean responsive storytelling.',
    features: [
      'Editorial archival layout with classical serif typography',
      'Subtle Three.js ambient visuals and responsive reading sections',
      'Deployed on Vercel with fast Vite static bundling',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Three.js'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/Suyog-Hospital',
    liveUrl: 'https://suyog-hospital.vercel.app',
    accentLabel: 'Digital Archive',
  },
  {
    id: 'urban-physio-clinic',
    title: 'Urban Physio Clinic',
    tagline: 'Modern Healthcare & Clinic Web Platform',
    category: 'Full-Stack Web',
    status: 'Deployed • InnovateHive Internship',
    role: 'Frontend & Webpage Development Intern (InnovateHive)',
    description:
      'Clean, patient-friendly web platform for Urban Physio Clinic built with Next.js, Framer Motion, and interactive Three.js visual accents.',
    problemStatement:
      'Local healthcare clinics need clear treatment navigation, trust-building design, and fast mobile booking journeys.',
    proposedSolution:
      'Developed a responsive Next.js site with smooth Framer Motion transitions, treatment sections, and modern Tailwind styling.',
    features: [
      'Responsive Next.js App Router architecture',
      'Smooth Framer Motion UI transitions & Three.js accents',
      'Clean clinic service overview and patient-first navigation',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/Urban-Physio-Clinic',
    liveUrl: 'https://urban-physio-clinic.vercel.app',
    accentLabel: 'Healthcare Web',
  },
  {
    id: 'code-share',
    title: 'CodeShare',
    tagline: '6-Character Code-Based File Transfer App',
    category: 'Tools & Utilities',
    status: 'Completed',
    role: 'Full-Stack Developer',
    description:
      'Full-stack file sharing web app allowing users to upload files up to 50MB and instantly generate unique 6-character codes for cross-device downloads.',
    problemStatement:
      'Quickly sharing files across devices without logging into cloud drives or messaging apps often creates unnecessary friction.',
    proposedSolution:
      'Built an Express + Multer file transfer service with cryptographically generated 6-character short codes, configurable expiration, download limits, and Helmet security.',
    features: [
      'Unique 6-character alphanumeric transfer codes (up to 50MB)',
      'Configurable expiration (1 Hour, 24 Hours, 7 Days) & download caps',
      'Helmet HTTP security headers, CORS & Multer validation',
      'Local transfer history and Vercel serverless deployment config',
    ],
    technologies: ['Node.js', 'Express', 'Multer', 'Helmet', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/Code-Share-prthm',
    accentLabel: 'File Transfer',
  },
  {
    id: 'resume-builder',
    title: 'Resume Builder',
    tagline: 'Instant Browser-Based Resume & PDF Generator',
    category: 'Tools & Utilities',
    status: 'Completed',
    role: 'Frontend Developer',
    description:
      'Interactive React web app for composing clean, structured resumes and exporting ready-to-share PDFs directly in the browser.',
    problemStatement:
      'Formatting resumes in word processors often breaks layout alignment when editing sections or exporting to PDF.',
    proposedSolution:
      'Created a structured React + Vite resume editor paired with html2pdf.js for instant one-click PDF generation.',
    features: [
      'Structured form-driven resume editing workflow',
      'Live formatted preview and one-click PDF export via html2pdf.js',
      'Fast client-side Vite + React architecture',
    ],
    technologies: ['React', 'JavaScript', 'Vite', 'html2pdf.js', 'Lucide Icons'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/resume-build-prthm',
    accentLabel: 'PDF Utility',
  },
  {
    id: 'sort-it-out',
    title: 'Sort It Out (Nashibacha Khel)',
    tagline: 'Interactive Decision-Maker Playground',
    category: 'Tools & Utilities',
    status: 'Completed',
    role: 'Frontend Developer',
    description:
      'Fast, playful decision-maker web playground featuring a spin wheel, coin flip, dice roll, card picker, random name picker, and bottle spin.',
    problemStatement:
      'Making quick group or casual decisions is more engaging with tactile, instant visual mini-games than plain random text.',
    proposedSolution:
      'Built a lightweight React playground combining six interactive decision modes with celebratory canvas-confetti feedback.',
    features: [
      'Six modes: Spin Wheel, Flip Coin, Roll Dice, Choose Card, Name Picker & Bottle Spin',
      'Instant confetti celebrations via canvas-confetti',
      'Lightweight React + Vite build',
    ],
    technologies: ['React', 'JavaScript', 'Vite', 'Canvas Confetti'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/sort-it-out-prthm',
    accentLabel: 'Interactive App',
  },
  {
    id: 'gravity-quiz',
    title: 'Gravity Quiz',
    tagline: 'Interactive Anti-Gravity Quiz Platform',
    category: 'Tools & Utilities',
    status: 'Completed',
    role: 'Frontend Developer',
    description:
      'Interactive quiz web application built with React and Tailwind CSS featuring dynamic feedback and celebratory completion effects.',
    problemStatement:
      'Standard multiple-choice quizzes often feel static and lack engaging visual feedback.',
    proposedSolution:
      'Created a responsive React quiz interface styled with Tailwind CSS and interactive canvas-confetti moments.',
    features: [
      'Interactive quiz progression and instant answer feedback',
      'Clean responsive layout built with Tailwind CSS',
      'Celebratory completion effects with canvas-confetti',
    ],
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Vite', 'Canvas Confetti'],
    githubUrl: 'https://github.com/PRATHAM-BURAN/gravity-quiz-prthm',
    accentLabel: 'Quiz App',
  },
];
