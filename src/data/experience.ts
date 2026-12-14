export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  location: string;
  type: 'Internship' | 'Simulation' | 'Leadership' | 'Community';
  responsibilities: string[];
  technologies?: string[];
}

export const workExperienceData: ExperienceItem[] = [
  {
    id: 'kiran-academy-java',
    organization: 'Kiran Academy (IT Training Institute)',
    role: 'Trainee Developer — Java Full Stack Internship',
    duration: 'Completed Nov 2026',
    location: 'Industrial Training',
    type: 'Internship',
    responsibilities: [
      'Completed Industrial Training with Internship in Java Full Stack development.',
      'Worked as a Trainee Developer contributing to an Industrial Project under the guidance of Kiran Academy’s Expert Technical Team.',
    ],
    technologies: ['Java Full Stack', 'Industrial Project'],
  },
  {
    id: 'innovatehive-intern',
    organization: 'InnovateHive',
    role: 'Video Editing, Graphic Design & Frontend Development Intern',
    duration: 'Aug 2026 – Sep 2026',
    location: 'Creative & Tech Team',
    type: 'Internship',
    responsibilities: [
      'Handled video editing and graphic design deliverables, producing engaging visual storytelling content for agency projects.',
      'Assisted with frontend and webpage development, completing web projects including InnovateHive, Suyog Hospital, and Urban Physio Clinic.',
    ],
    technologies: ['Video Editing', 'Graphic Design', 'Frontend Development', 'Webpage Development'],
  },
  {
    id: 'forage-data',
    organization: 'Forage',
    role: 'Data Specialist (Virtual Experience)',
    duration: 'Aug 2025',
    location: 'Remote',
    type: 'Simulation',
    responsibilities: [
      'Performed exploratory data analysis and risk profiling on financial datasets.',
      'Applied AI techniques to predict delinquency and improve collections strategy.',
      'Prepared structured business reports and data storytelling for decision-making.',
    ],
    technologies: ['Python', 'EDA', 'Risk Profiling', 'Data Storytelling'],
  },
  {
    id: 'softmusk-intern',
    organization: 'Softmusk Info Pvt. Ltd.',
    role: 'Full-Stack Development Intern',
    duration: 'Jun 2024 – Jul 2024',
    location: 'Maharashtra, India',
    type: 'Internship',
    responsibilities: [
      'Worked on full-stack web development and cloud deployment workflows.',
      'Gained practical industry exposure across Python, modern web development, and database management.',
    ],
    technologies: ['Python', 'Web Development', 'Databases', 'Cloud Deployment'],
  },
];

export const leadershipData: ExperienceItem[] = [
  {
    id: 'aws-media-colead',
    organization: 'AWS Student Builder Group — ISBM COE',
    role: 'Media Co-Lead & Builder Member',
    duration: 'Mar 2026 – Present',
    location: 'Pune, Maharashtra',
    type: 'Leadership',
    responsibilities: [
      'Serving as Media Co-Lead (Oct 2026 – Present) after active membership (Mar 2026 – Sep 2026).',
      'Driving visual communication, event coverage, and technical community outreach for cloud workshops.',
    ],
  },
  {
    id: 'spcr-member',
    organization: 'Students Progress & Corporations Cell (SPCR) — ISBM COE',
    role: 'Member',
    duration: 'Feb 2026 – Present',
    location: 'Pune, Maharashtra',
    type: 'Community',
    responsibilities: [
      'Supporting student career readiness, industry-connect initiatives, and corporate coordination.',
    ],
  },
  {
    id: 'cesa-media',
    organization: 'Computer Engineering Students Association (CESA) — ISBM COE',
    role: 'Member, Media Cell',
    duration: 'Sep 2025 – Sep 2026',
    location: 'Pune, Maharashtra',
    type: 'Community',
    responsibilities: [
      'Contributed visual media, event reels, and digital design for departmental technical and cultural initiatives.',
    ],
  },
  {
    id: 'compesa-vp',
    organization: 'COMPESA — Yashwantrao Bhonsale Institute of Technology',
    role: 'Vice President',
    duration: 'Aug 2023 – Jul 2024',
    location: 'Sawantwadi, Maharashtra',
    type: 'Leadership',
    responsibilities: [
      'Led student association planning, technical workshops, and peer coordination across Computer Engineering batches.',
    ],
  },
];
