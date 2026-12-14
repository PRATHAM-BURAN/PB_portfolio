export interface SocialLink {
  id: 'email' | 'linkedin' | 'github' | 'whatsapp' | 'phone' | 'creative';
  label: string;
  handle: string;
  href: string;
  external?: boolean;
}

export const personalData = {
  fullName: 'Pratham Prasad Buran',
  displayName: 'Pratham Buran',
  initials: 'PB',
  designation: 'Third-Year Computer Engineering Student',
  institution: 'ISBM College of Engineering, Pune',
  previousQualification: 'Diploma in Computer Engineering',
  previousInstitution: 'Yashwantrao Bhonsale Institute of Technology',
  headline:
    'Passionate about technology, driven by innovation, and focused on turning ideas into real-world solutions.',
  intro:
    "Hi, I'm Pratham Buran, a third-year Computer Engineering student passionate about software development, AI, and emerging technologies. I enjoy building innovative projects, exploring new ideas, and turning challenges into practical solutions.",
  oneLiner:
    'Blending technology and creativity to build, design, and create meaningful digital experiences.',
  locations: ['Pune, Maharashtra', 'Ichalkaranji (Kolhapur), Maharashtra'],
  email: 'prathamb73official@gmail.com',
  phoneDisplay: '+91 90211 58105',
  phoneHref: 'tel:+919021158105',
  whatsappHref: 'https://wa.me/919021158105',
  githubUsername: 'PRATHAM-BURAN',
  githubUrl: 'https://github.com/PRATHAM-BURAN',
  linkedinUrl: 'https://www.linkedin.com/in/pratham-buran',
  creativeUrl: 'https://prthm-fx.vercel.app/',
  portraits: {
    hero: {
      src: '/images/pratham-studio.png',
      alt: 'Studio portrait of Pratham Buran in a black blazer',
    },
    about: {
      src: '/images/pratham-suit.png',
      alt: 'Formal portrait of Pratham Buran in a black suit and tie',
    },
  },
  technicalInterests: [
    'AI Agents & Agentic AI',
    'AI-powered Automation',
    'Solution-oriented Website Design',
    'Full-Stack Web Development',
    'Exploring Emerging Technologies',
  ],
  creativeInterests: [
    'Video Editing & Reel Making',
    'Content Creation',
    'Visual Storytelling',
    'Creative Design & Digital Media',
  ],
  aboutParagraphs: [
    "I'm a Third-Year Computer Engineering student at ISBM College of Engineering, Pune, building on a Diploma in Computer Engineering from Yashwantrao Bhonsale Institute of Technology. My path has always centered on practical building—moving from core fundamentals to full-stack web apps, mobile tools, and AI-driven workflows.",
    'Alongside engineering, I create cinematic edits and visual stories at PRTHM FX. That creative lens shapes how I approach software: clean structure, purposeful motion, and interfaces that feel intuitive from the first interaction.',
  ],
  footerTagline: 'Designed with creativity, developed with passion.',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@PRATHAM-BURAN',
      href: 'https://github.com/PRATHAM-BURAN',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/pratham-buran',
      href: 'https://www.linkedin.com/in/pratham-buran',
      external: true,
    },
    {
      id: 'creative',
      label: 'PRTHM FX',
      handle: 'prthm-fx.vercel.app',
      href: 'https://prthm-fx.vercel.app/',
      external: true,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: '+91 90211 58105',
      href: 'https://wa.me/919021158105',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'prathamb73official@gmail.com',
      href: 'mailto:prathamb73official@gmail.com',
    },
    {
      id: 'phone',
      label: 'Phone',
      handle: '+91 90211 58105',
      href: 'tel:+919021158105',
    },
  ] satisfies SocialLink[],
} as const;
