export type ProcessStep = {
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  { title: 'Discover', description: 'Understand the problem, requirements, and desired outcome.' },
  { title: 'Design', description: 'Plan the architecture, workflow, and solution.' },
  { title: 'Develop', description: 'Build, integrate, and refine the system.' },
  { title: 'Deliver', description: 'Test, optimize, and deliver the finished solution.' }
];
