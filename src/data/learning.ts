export interface LearningItem {
  id: string;
  topic: string;
  focus: string;
  objective: string;
  relatedProject?: string;
}

export const currentlyLearningData: LearningItem[] = [
  {
    id: 'agentic-ai',
    topic: 'AI Agents & Agentic Workflows',
    focus: 'Multi-step reasoning, tool orchestration & real-world automation',
    objective:
      'Designing reliable autonomous agents that pair LLM reasoning with structured APIs and deterministic fallbacks.',
    relatedProject: 'AI Smart Delivery Route Agent',
  },
  {
    id: 'cloud-systems',
    topic: 'Cloud Architecture & Deployment',
    focus: 'OCI Generative AI, AWS Builder practices & real-time backends',
    objective:
      'Deepening scalable deployment patterns, real-time telemetry pipelines, and production observability.',
    relatedProject: 'BhoomiRakshak',
  },
  {
    id: 'creative-engineering',
    topic: 'Interactive Web Craft & Motion',
    focus: 'Accessible micro-interactions, WebGL accents & editorial UI',
    objective:
      'Combining software precision with visual storytelling to build memorable, fast, and inclusive web experiences.',
    relatedProject: 'PRTHM FX',
  },
];
