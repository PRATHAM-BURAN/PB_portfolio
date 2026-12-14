export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Cloud & AI' | 'Development' | 'Creative & Media';
  summary: string;
  credentialId?: string;
  verificationUrl?: string;
  previewImage?: string;
}

export const certificatesData: CertificateItem[] = [
  {
    id: 'kiran-academy-java-fullstack-2026',
    title: 'Java Full Stack — Industrial Training & Internship Completion',
    issuer: 'Kiran Academy',
    date: '29 Nov 2026',
    category: 'Development',
    credentialId: 'JBK-INT-COMP-202611-000094',
    summary:
      'Completed Industrial Training with Internship as a Trainee Developer at Kiran Academy, contributing to an industrial project in Java Full Stack under expert technical guidance.',
  },
  {
    id: 'innovatehive-internship-2026',
    title: 'Internship Completion Certificate — Video Editing',
    issuer: 'InnovateHive',
    date: '02 Oct 2026',
    category: 'Creative & Media',
    previewImage: '/images/innovatehive-certificate.jpg',
    summary:
      'Successfully completed a 2-month internship (01 Aug 2026 – 30 Sep 2026) at InnovateHive, demonstrating strong video editing and visual storytelling skills across team projects.',
  },
  {
    id: 'oci-genai-2025',
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle',
    date: '2025',
    category: 'Cloud & AI',
    summary:
      'Industry certification validating expertise in Large Language Models (LLMs), OCI Generative AI services, prompt engineering, RAG architectures, and enterprise AI deployment.',
    verificationUrl: 'https://www.linkedin.com/in/pratham-buran',
  },
];
