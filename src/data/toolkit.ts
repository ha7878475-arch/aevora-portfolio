export type ToolkitCategory = {
  title: string;
  items: string[];
  level?: string;
};

export const toolkitCategories: ToolkitCategory[] = [
  {
    title: 'AI & Automation',
    items: ['AI APIs', 'LLM Integrations', 'AI Agents', 'Workflow Automation Tools']
  },
  {
    title: 'Development',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Python']
  },
  {
    title: 'Integration',
    items: ['REST APIs', 'Webhooks', 'Third-Party Integrations', 'Database Technologies']
  }
];
