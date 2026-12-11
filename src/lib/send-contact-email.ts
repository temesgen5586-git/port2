import { Resend } from 'resend';
import type { ContactPayload } from '@/types/portfolio';
import { buildContactEmailBodies } from './contact-email-body';

export type SendResult = { ok: true } | { ok: false; reason: 'not-configured' | 'provider-error' };

/** Sends the message through Resend. Secrets are read from server-side environment variables only. */
export async function sendContactEmail(payload: ContactPayload): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? 'Portfolio Contact <onboarding@resend.dev>';

  if (!apiKey || !to) return { ok: false, reason: 'not-configured' };

  const { text, html } = buildContactEmailBodies(payload);
  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      text,
      html,
    });
    if (error) {
      console.error('[contact] Resend rejected the message:', error.name, error.message);
      return { ok: false, reason: 'provider-error' };
    }
    return { ok: true };
  } catch (caught) {
    console.error('[contact] Resend request failed:', caught instanceof Error ? caught.message : 'unknown error');
    return { ok: false, reason: 'provider-error' };
  }
}
