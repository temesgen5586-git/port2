/** Serialises JSON-LD safely for a <script> tag (prevents `</script>` breakouts). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
