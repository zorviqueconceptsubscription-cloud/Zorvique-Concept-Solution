import { z } from 'zod';
import { serviceTitles } from '@/config/services';

export const SERVICE_OPTIONS = [...serviceTitles, 'Not sure yet'];
export const BUDGET_OPTIONS = ['Under $10k', '$10k – $25k', '$25k – $50k', '$50k – $100k', '$100k+', 'Not sure yet'];
export const TIMELINE_OPTIONS = ['As soon as possible', 'Within 1–3 months', 'Within 3–6 months', 'Just exploring'];

const optionalText = (max, label) =>
  z.string().trim().max(max, { error: `${label} must be ${max} characters or fewer` }).optional().or(z.literal(''));

const optionalChoice = (values) => z.union([z.enum(values), z.literal('')]).optional();

/** Shared by the contact form (client) and the API route (server). */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: 'Please enter your name' })
    .max(100, { error: 'Name must be 100 characters or fewer' }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, { error: 'Email is too long' })
    .pipe(z.email({ error: 'Please enter a valid email address' })),
  phone: z
    .string()
    .trim()
    .max(30, { error: 'Phone number is too long' })
    .regex(/^[0-9+()\-.\s]*$/, { error: 'Use digits, spaces, and + ( ) - only' })
    .optional()
    .or(z.literal('')),
  company: optionalText(120, 'Company'),
  service: z.enum(SERVICE_OPTIONS, { error: 'Please choose the closest option' }),
  detail: optionalText(120, 'Service detail'),
  budget: optionalChoice(BUDGET_OPTIONS),
  timeline: optionalChoice(TIMELINE_OPTIONS),
  message: z
    .string()
    .trim()
    .min(20, { error: 'Please share a little more detail (at least 20 characters)' })
    .max(3000, { error: 'Message must be 3,000 characters or fewer' }),
});

export const contactDefaults = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  detail: '',
  budget: '',
  timeline: '',
  message: '',
};
