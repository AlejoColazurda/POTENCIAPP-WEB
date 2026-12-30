import { getTranslations, setRequestLocale } from "next-intl/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import {
  ContactSlide,
  FaqSlide,
  GainsSlide,
  HeroSlide,
  OffersSlide,
  ProblemSlide,
  ProjectsSlide,
  PromiseSlide,
  ServicesSlide,
  StepsSlide,
  TeamSlide,
  VideoSlide,
  WhatsAppBand,
  WrittenSlide,
} from "@/components/home/slides"
import { faqJsonLd, websiteJsonLd } from "@/lib/company"

/**
 * The home page is the commercial deck, slide by slide: the problem, how to
 * start small, what we do, proof, who we are, what you gain, commitments, how to start and contact. Proof comes
 * right after the services: it is what a visitor checks first.
 */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  // FAQPage structured data: the same Q&A the FAQ slide renders, so search
  // and answer engines can quote it directly.
  const tFaq = await getTranslations({ locale, namespace: "faq" })
  const faqItems = tFaq.raw("items") as { q: string; a: string }[]
  const faqLd = faqJsonLd(locale, faqItems)
  // WebSite (site name + alternate spellings): Google only reads it on the home page.
  const websiteLd = websiteJsonLd(locale)

  return (
    <div className="min-h-screen bg-gray-950 font-ed-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Header />
      <main>
        <HeroSlide />
        <ProblemSlide />
        <OffersSlide />
        <ServicesSlide />
        <ProjectsSlide />
        <PromiseSlide />
        <TeamSlide />
        <WhatsAppBand />
        <GainsSlide />
        <VideoSlide />
        <WrittenSlide />
        <StepsSlide />
        <FaqSlide />
        <ContactSlide />
      </main>
      <Footer />
    </div>
  )
}
