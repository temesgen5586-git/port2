import { z } from 'zod';
import type { ContactPayload } from '@/types/portfolio';

export const CONTACT_LIMITS = { nameMin: 2, nameMax: 80, subjectMin: 3, subjectMax: 120, messageMin: 10, messageMax: 3000, emailMax: 254 } as const;

const noLineBreaks = /^[^\r\n]*$/;

/** One schema shared by the browser form (React Hook Form) and the server route, so rules never drift. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.nameMin, `Enter your name (at least ${CONTACT_LIMITS.nameMin} characters).`)
    .max(CONTACT_LIMITS.nameMax, `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`)
    .regex(noLineBreaks, 'Name cannot contain line breaks.'),
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email address.')
    .max(CONTACT_LIMITS.emailMax, 'Email address is too long.')
    .email('Enter a valid email address, like name@example.com.'),
  subject: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.subjectMin, `Enter a subject (at least ${CONTACT_LIMITS.subjectMin} characters).`)
    .max(CONTACT_LIMITS.subjectMax, `Subject must be ${CONTACT_LIMITS.subjectMax} characters or fewer.`)
    .regex(noLineBreaks, 'Subject cannot contain line breaks.'),
  message: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.messageMin, `Write a message (at least ${CONTACT_LIMITS.messageMin} characters).`)
    .max(CONTACT_LIMITS.messageMax, `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export type ContactValidationResult = { ok: true; data: ContactPayload } | { ok: false; errors: ContactErrors };

/** Validates untrusted input on the server. Returns the first message for each failing field. */
export function validateContactPayload(input: unknown): ContactValidationResult {
  const source = typeof input === 'object' && input !== null && !Array.isArray(input) ? input : {};
  const result = contactSchema.safeParse(source);
  if (result.success) return { ok: true, data: { ...result.data, message: result.data.message.replace(/\r\n/g, '\n') } };
  const errors: ContactErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof ContactPayload | undefined;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return { ok: false, errors };
}
