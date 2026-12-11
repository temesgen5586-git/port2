import { NextResponse } from 'next/server';
import { validateContactPayload } from '@/lib/contact-schema';
import { createRateLimiter } from '@/lib/rate-limit';
import { getClientIdentifier, isAllowedOrigin } from '@/lib/request';
import { sendContactEmail } from '@/lib/send-contact-email';
import { siteUrl } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 10_000;
/** A human needs longer than this to fill the form; most bots submit instantly. */
const MIN_FILL_TIME_MS = 2_000;

// 5 messages per IP per hour. See src/lib/rate-limit.ts for the serverless caveat.
const checkRateLimit = createRateLimiter({ limit: 5, windowMs: 60 * 60 * 1000 });

function json(body: Record<string, unknown>, status: number, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request.headers, [siteUrl])) {
    return json({ ok: false, message: 'This request was blocked.' }, 403);
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ ok: false, message: 'Send the form as JSON.' }, 415);
  }

  const rate = checkRateLimit(getClientIdentifier(request.headers));
  if (!rate.allowed) {
    return json(
      { ok: false, message: 'Too many messages from this connection. Please try again later or email me directly.' },
      429,
      { 'Retry-After': String(rate.retryAfterSeconds) },
    );
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_BYTES) return json({ ok: false, message: 'Message is too large.' }, 413);

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, message: 'Invalid request.' }, 400);
  }

  const fields = typeof parsed === 'object' && parsed !== null ? (parsed as Record<string, unknown>) : {};

  // Honeypot: real people never see or fill this field. Pretend success so bots learn nothing.
  if (typeof fields.website === 'string' && fields.website.trim() !== '') {
    return json({ ok: true, message: 'Message sent.' }, 200);
  }

  const startedAt = Number(fields.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_TIME_MS) {
    return json({ ok: false, message: 'That was very quick. Please check your message and send it again.' }, 400);
  }

  const result = validateContactPayload(fields);
  if (!result.ok) return json({ ok: false, message: 'Please fix the highlighted fields.', errors: result.errors }, 422);

  const sent = await sendContactEmail(result.data);
  if (!sent.ok) {
    if (sent.reason === 'not-configured') {
      console.error('[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set.');
      return json({ ok: false, message: 'The contact form is not available right now. Please email me directly.' }, 503);
    }
    return json({ ok: false, message: 'Your message could not be sent. Please try again or email me directly.' }, 502);
  }

  return json({ ok: true, message: 'Message sent. Thank you — I will reply as soon as I can.' }, 200);
}

export function GET() {
  return json({ ok: false, message: 'Method not allowed.' }, 405, { Allow: 'POST' });
}
