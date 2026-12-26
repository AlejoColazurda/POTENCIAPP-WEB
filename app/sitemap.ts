import fs from "node:fs"
import path from "node:path"
import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"
import { blogIndexUrl, blogPostUrl } from "@/lib/blog/urls"
import { SERVICIOS, SERVICIOS_PATH, servicioPath } from "@/lib/servicios"
import { RECURSOS, RECURSOS_PATH, recursoPath } from "@/lib/recursos"
import { ARGENTINA_PATH, ZONAS, zonaPath } from "@/lib/zonas"

/** The date the canonical of the translated articles was fixed: all of them changed then. */
const CANONICAL_FIX = "2026-12-21"

/**
 * Markdown articles with the languages they really exist in. A language
 * without a translation shows the Spanish text with the Spanish canonical, so
 * it must not be listed here.
 */
function publishedFilePosts(): { slug: string; lastModified: Date; locales: string[] }[] {
  const dir = path.join(process.cwd(), "content", "blog")
  if (!fs.existsSync(dir)) return []
  const files = new Set(fs.readdirSync(dir))
  return [...files].flatMap((file) => {
    const slug = file.match(/^([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/)?.[1]
    if (!slug) return []
    const date = fs.readFileSync(path.join(dir, file), "utf8").match(/^date:\s*"?(\d{4}-\d{2}-\d{2})/m)?.[1]
    return {
      slug,
      lastModified: new Date(date && date > CANONICAL_FIX ? date : CANONICAL_FIX),
      locales: locales.filter((l) => l === defaultLocale || files.has(`${slug}.${l}.md`)),
    }
  })
}

/**
 * Do not import next-intl `routing` here. Metadata routes run outside the
 * locale layout; that import is a common `/sitemap.xml` 500.
 */
export const dynamic = "force-static"
export const revalidate = 3600

const locales = ["es", "en", "pt", "fr"] as const
const defaultLocale = "es"

function originFor(locale: string) {
  return locale === defaultLocale ? SITE_URL : `${SITE_URL}/${locale}`
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const pages: MetadataRoute.Sitemap = locales.flatMap((locale) => [
    {
      url: originFor(locale),
      lastModified,
      changeFrequency: "monthly",
      priority: locale === defaultLocale ? 1 : 0.8,
    },
    {
      url: `${originFor(locale)}/antes-de-contratarnos`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${originFor(locale)}/baradero`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${originFor(locale)}/legal`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: blogIndexUrl(locale),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ])

  const posts: MetadataRoute.Sitemap = publishedFilePosts().flatMap((post) =>
    post.locales.map((locale) => ({
      url: blogPostUrl(post.slug, locale),
      lastModified: post.lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      alternates: {
        languages: Object.fromEntries([
          ...post.locales.map((l) => [l, blogPostUrl(post.slug, l)]),
          ["x-default", blogPostUrl(post.slug, defaultLocale)],
        ]),
      },
    })),
  )

  // Spanish-only national and local pages (no locale prefix).
  const esOnly: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}${ARGENTINA_PATH}`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}${SERVICIOS_PATH}`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...SERVICIOS.map((s) => ({
      url: `${SITE_URL}${servicioPath(s.slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}${RECURSOS_PATH}`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    ...RECURSOS.map((r) => ({
      url: `${SITE_URL}${recursoPath(r.slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...ZONAS.map((z) => ({
      url: `${SITE_URL}${zonaPath(z.slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]

  return [...pages, ...esOnly, ...posts]
}
