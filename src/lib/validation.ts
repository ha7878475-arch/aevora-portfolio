import { z } from 'zod';
import { site } from '@/data/site';
import { serviceOptions } from '@/data/services';

export const projectTypeValues = [...serviceOptions, 'Something else'] as const;
export const budgetValues = site.contact.budgetOptions;

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(80, 'Name must be 80 characters or fewer.'),
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.').max(120, 'Email is too long.'),
  projectType: z.enum(projectTypeValues, { message: 'Please select a valid project type.' }),
  budget: z.enum([...budgetValues, ''], { message: 'Please select a valid budget range.' }).optional().transform((value) => value || undefined),
  message: z.string().trim().min(20, 'Message should be at least 20 characters.').max(2000, 'Message must be 2000 characters or fewer.'),
  website: z.string().max(500).optional().default('')
});

export type ContactInput = z.infer<typeof contactSchema>;

export function formatZodErrors(error: z.ZodError) {
  return error.issues.reduce<Record<string, string>>((acc, issue) => {
    const key = issue.path[0] ? String(issue.path[0]) : 'form';
    acc[key] = issue.message;
    return acc;
  }, {});
}
