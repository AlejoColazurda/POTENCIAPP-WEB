import type { Metadata } from "next"
import { setRequestLocale } from "next-intl/server"
import { LegalDocPage } from "@/components/legal-doc"
import { LEGAL_PATHS, legalDoc } from "@/lib/legal-plataforma"

/** Meta reads this URL from the app settings: keep the route stable. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const doc = legalDoc("eliminacion", locale)
  return {
    title: `${doc.title} · PotenciApp`,
    description: doc.intro,
    alternates: {
      canonical: locale === "es" ? LEGAL_PATHS.eliminacion : `/${locale}${LEGAL_PATHS.eliminacion}`,
    },
  }
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  return <LegalDocPage doc={legalDoc("eliminacion", locale)} current="eliminacion" locale={locale} />
}
