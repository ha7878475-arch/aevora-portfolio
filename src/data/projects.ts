export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image?: string; // Optional local image path; the generated visual is used when omitted.
  visual: 'orbit' | 'flow' | 'chat' | 'nodes' | 'grid';
  links: { project?: string; github?: string; demo?: string };
  caseStudyPath?: string;
  liveDashboardUrl?: string;
  isExample: boolean;
};

export const invoiceFraudDashboardUrl = 'https://invoice-fraud-dashboard-v2-web.onrender.com/login';

export const projects: Project[] = [
  {
    slug: 'ai-invoice-fraud-detector',
    title: 'AI Invoice Fraud Detector',
    category: 'AI & Finance Operations',
    description: 'A deployed dashboard for monitoring invoice records, reviewing suspicious activity, managing human reviews, and inspecting audit history.',
    tags: ['AI', 'Invoice Review', 'Human Review', 'Audit History'],
    visual: 'grid',
    links: {},
    caseStudyPath: '/projects/ai-invoice-fraud-detector',
    liveDashboardUrl: invoiceFraudDashboardUrl,
    isExample: false
  },
  {
    slug: 'custom-ai-assistant',
    title: 'Custom AI Assistant',
    category: 'AI Experience',
    description: 'An intelligent assistant designed to help users get answers, take actions, and move through tasks without friction.',
    tags: ['LLM', 'UX', 'Automation', 'TypeScript'],
    visual: 'orbit',
    links: { project: '', github: '', demo: '' },
    isExample: true
  },
  {
    slug: 'workflow-automation',
    title: 'Intelligent Workflow Automation',
    category: 'Automation',
    description: 'A custom workflow layer that reduces repetitive tasks and coordinates tools across a business process.',
    tags: ['Automation', 'Workflow', 'APIs', 'Python'],
    visual: 'flow',
    links: { project: '', github: '', demo: '' },
    isExample: true
  },
  {
    slug: 'ai-chatbot',
    title: 'AI-Powered Chatbot',
    category: 'Conversational AI',
    description: 'A conversational interface for answering questions, guiding decisions, and helping users move through digital systems more smoothly.',
    tags: ['AI', 'Chat', 'UX', 'REST API'],
    visual: 'chat',
    links: { project: '', github: '', demo: '' },
    isExample: true
  },
  {
    slug: 'api-integration',
    title: 'API Integration System',
    category: 'System Design',
    description: 'Connected tools and services through a clean data layer so information flows reliably across platforms.',
    tags: ['API', 'Integration', 'Node.js', 'TypeScript'],
    visual: 'nodes',
    links: { project: '', github: '', demo: '' },
    isExample: true
  },
  {
    slug: 'smart-automation',
    title: 'Smart Business Automation',
    category: 'Operational Design',
    description: 'A system that automates decisions and repetitive steps while keeping the process transparent and easy to monitor.',
    tags: ['Automation', 'Business', 'AI', 'Data'],
    visual: 'grid',
    links: { project: '', github: '', demo: '' },
    isExample: true
  }
];
