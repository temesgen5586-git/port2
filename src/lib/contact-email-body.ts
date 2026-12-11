import type { ContactPayload } from '../types/portfolio';
import { escapeHtml } from './html';

/** Builds the plain-text and HTML bodies. All user text is escaped in the HTML version. */
export function buildContactEmailBodies(payload: ContactPayload) {
  const text = `New message from your portfolio contact form\n\nName: ${payload.name}\nEmail: ${payload.email}\nSubject: ${payload.subject}\n\n${payload.message}\n`;
  const html = `<div style="font-family:system-ui,sans-serif;line-height:1.6;color:#0a1a1a">
<h2 style="margin:0 0 12px">New portfolio message</h2>
<p style="margin:0"><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
<p style="margin:0"><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
<p style="margin:0 0 16px"><strong>Subject:</strong> ${escapeHtml(payload.subject)}</p>
<div style="white-space:pre-wrap;border-left:3px solid #14b8a6;padding-left:12px">${escapeHtml(payload.message)}</div>
</div>`;
  return { text, html };
}
