import type { BlogCategory } from "./types"

const CTA_KEYS = ["software", "security", "stores", "marketing", "tools"] as const
export type CtaKey = (typeof CTA_KEYS)[number]

/** Which call to action (blogUi.ctas.*) goes with a category. */
export function ctaKey(category: BlogCategory): CtaKey {
  return (CTA_KEYS as readonly string[]).includes(category) ? (category as CtaKey) : "software"
}

/**
 * Splits an article at the "## " heading closest to its middle, to place a call
 * to action there. Short articles come back whole.
 */
export function splitForInlineCta(content: string): [string, string | null] {
  const text = content.replace(/\r\n/g, "\n")
  const headings = [...text.matchAll(/^## /gm)].map((m) => m.index).slice(1)
  if (headings.length < 2) return [text, null]
  const middle = text.length / 2
  const cut = headings.reduce((a, b) => (Math.abs(b - middle) < Math.abs(a - middle) ? b : a))
  return [text.slice(0, cut), text.slice(cut)]
}
