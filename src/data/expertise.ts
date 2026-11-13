export type ExpertiseItem = {
  title: string;
  description: string;
  icon: 'sparkles' | 'bot' | 'workflow' | 'api' | 'assistant' | 'globe';
};

export const expertiseItems: ExpertiseItem[] = [
  { title: 'AI Development', description: 'Building AI-powered applications and intelligent solutions.', icon: 'sparkles' },
  { title: 'AI Agents', description: 'Developing intelligent agents that can understand tasks, use tools, and execute multi-step workflows.', icon: 'bot' },
  { title: 'Workflow Automation', description: 'Designing automated workflows that eliminate repetitive manual processes.', icon: 'workflow' },
  { title: 'API Integration', description: 'Connecting websites, applications, platforms, and services through APIs.', icon: 'api' },
  { title: 'Intelligent Assistants', description: 'Building custom AI assistants that help users interact with digital systems.', icon: 'assistant' },
  { title: 'Web Development', description: 'Creating modern, responsive, and functional web experiences.', icon: 'globe' }
];
