/**
 * Serializes structured data for a `<script type="application/ld+json">` tag.
 * Escapes `<` so text from Shopify (e.g. `</script>`) cannot close the tag.
 */
export function serializeJsonLd (data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
