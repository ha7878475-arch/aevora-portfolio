export type Service = {
  title: string;
  description: string;
};

export const services: Service[] = [
  { title: 'Custom AI Assistant Development', description: 'Designing helpful AI experiences that fit how people actually work.' },
  { title: 'AI Agent Development', description: 'Building task-oriented agents that can reason through workflows and take action.' },
  { title: 'Business Process Automation', description: 'Reducing repetition and improving consistency with thoughtful automation.' },
  { title: 'Workflow Automation', description: 'Connecting steps, triggers, and systems into simpler operational flows.' },
  { title: 'API Integration', description: 'Linking services, tools, and applications into a coherent system.' },
  { title: 'AI Chatbot Development', description: 'Creating focused conversational interfaces for support, engagement, and help.' },
  { title: 'Web Application Development', description: 'Building clean, responsive digital products that solve real daily tasks.' },
  { title: 'AI-Powered Business Solutions', description: 'Turning business processes into more efficient, flexible systems with AI.' }
];

export const serviceOptions = services.map((service) => service.title);
