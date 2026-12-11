/** Best-effort client IP from proxy headers (used only as a rate-limit key). */
export function getClientIdentifier(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  const firstForwarded = forwarded?.split(',')[0]?.trim();
  return firstForwarded || headers.get('x-real-ip') || 'unknown';
}

/**
 * Blocks cross-site form posts. Browsers always send Origin on cross-origin POSTs.
 * An Origin is accepted when it matches the Host the request was sent to, or an explicitly allowed origin.
 * Requests with no Origin (curl, server-to-server) pass this check; they still hit every other protection.
 */
export function isAllowedOrigin(headers: Headers, allowedOrigins: readonly string[] = []): boolean {
  const origin = headers.get('origin');
  if (!origin) return true;
  if (allowedOrigins.includes(origin)) return true;
  try {
    return new URL(origin).host === headers.get('host');
  } catch {
    return false;
  }
}
