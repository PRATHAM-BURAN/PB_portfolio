export interface EducationItem {
  id: string;
  qualification: string;
  institution: string;
  location: string;
  duration: string;
  status: 'Current' | 'Completed';
  details: string[];
}

export const educationData: EducationItem[] = [
  {
    id: 'isbm-be',
    qualification: 'Computer Engineering (Undergraduate Degree)',
    institution: 'ISBM College of Engineering, Pune',
    location: 'Pune, Maharashtra',
    duration: 'Aug 2025 – May 2028',
    status: 'Current',
    details: [
      'Currently in Third Year, focusing on software engineering, AI agents, and full-stack architecture.',
      'Active in AWS Student Builder Group (Media Co-Lead), SPCR Cell, and CESA Media Cell.',
    ],
  },
  {
    id: 'ybit-diploma',
    qualification: 'Diploma in Computer Engineering',
    institution: 'Yashwantrao Bhonsale Institute of Technology',
    location: 'Sawantwadi, Maharashtra',
    duration: 'Sep 2022 – May 2025',
    status: 'Completed',
    details: [
      'Built strong core foundations in programming, databases, networking, and web development.',
      'Served as Vice President of COMPESA (2023–2024) and completed industry internship at Softmusk Info Pvt. Ltd.',
    ],
  },
  {
    id: 'cbse-ssc',
    qualification: 'Secondary School Certificate (SSC, 10th)',
    institution: 'CBSE Board',
    location: 'Maharashtra, India',
    duration: '2022',
    status: 'Completed',
    details: ['Completed secondary schooling under the Central Board of Secondary Education (CBSE).'],
  },
];
