import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  locales: ["es", "en", "pt", "fr"],
  defaultLocale: "es",
  localePrefix: "as-needed",
  // The automatic `Link` header announces every page in the four languages,
  // even articles that only exist in Spanish, and Google then crawls copies it
  // cannot index. Each page declares its real languages in its own metadata.
  alternateLinks: false,
})

export type Locale = (typeof routing.locales)[number]
