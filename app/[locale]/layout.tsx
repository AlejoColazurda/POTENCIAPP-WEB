import type { Metadata, Viewport } from "next"
import { NextIntlClientProvider, hasLocale } from "next-intl"
import { setRequestLocale, getMessages, getTranslations } from "next-intl/server"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"
import { ServicePicker } from "@/components/service-picker"
import { organizationJsonLd } from "@/lib/company"
import { FEATURED_PROJECT } from "@/lib/projects"
import { interTight, unbounded } from "../fonts/editorial"
import "../globals.css"

/**
 * Namespaces read by client components (header, footer, picker, blog, error
 * page). Everything else renders on the server; sending the whole file added
 * ~25 KB to every page. A new client `useTranslations("x")` must be listed here.
 */
const CLIENT_NAMESPACES = [
  "nav", "megaMenu", "servicePicker", "contact", "footer", "lang", "blog", "blogUi", "status",
] as const

const ORG_JSONLD = organizationJsonLd(
  "Empresa de desarrollo de software a medida y marketing digital: aplicaciones iOS y Android, sistemas y tiendas online desarrolladas desde cero, tiendas en Tiendanube, Empretienda, Shopify y WooCommerce, cuentas y anuncios en Mercado Libre, anuncios en Meta Ads, Google Ads y Mercado Libre Ads, sitios en WordPress y a medida, sistemas internos, IA aplicada, ciberseguridad, arquitectura de software e infraestructura cloud (Docker, AWS, VPS, redes, mantenimiento). Contrato con hitos y fechas, precio cerrado, factura y garantía por escrito.",
)

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "meta" })
  return {
    metadataBase: new URL("https://www.potenciapp.com"),
    title: t("title"),
    description: t("description"),
    applicationName: "PotenciApp",
    // Declared explicitly: Google picks the results favicon from these <link>
    // tags on the home page and prefers sizes that are multiples of 48px.
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/branding/favicons/favicon-48.png", sizes: "48x48", type: "image/png" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
    },
    alternates: {
      canonical: locale === "es" ? "/" : `/${locale}`,
      languages: { es: "/", en: "/en", pt: "/pt", fr: "/fr", "x-default": "/" },
    },
    openGraph: {
      title: t("ogTitle"),
      description: t("ogDescription"),
      type: "website",
      locale,
      siteName: "PotenciApp",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "PotenciApp" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("ogTitle"),
      description: t("ogDescription"),
      images: ["/og.png"],
    },
  }
}

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  setRequestLocale(locale)
  const all = await getMessages()
  const messages = {
    ...Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, all[ns]])),
    // The Servicios menu shows one project; it does not need the other fifteen.
    portfolio: { items: { [FEATURED_PROJECT.key]: all.portfolio.items[FEATURED_PROJECT.key] } },
  }

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`dark site ${unbounded.variable} ${interTight.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-gray-950 text-gray-100"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
        <NextIntlClientProvider messages={messages}>
          {children}
          <ServicePicker />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
