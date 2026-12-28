import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowRight, ArrowUpRight, Check, Download, X } from "lucide-react"
import { setRequestLocale } from "next-intl/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { CalculadoraPrecio } from "@/components/recursos/calculadora-precio"
import { GeneradorQr } from "@/components/recursos/generador-qr"
import { Reveal, SectionIndex } from "@/components/editorial/reveal"
import { Link } from "@/i18n/navigation"
import { ORG_ID, faqJsonLd } from "@/lib/company"
import { breadcrumbJsonLd, esOnlyMetadata, pageUrl } from "@/lib/pages"
import { RECURSOS, RECURSOS_PATH, getRecurso, recursoPath } from "@/lib/recursos"
import { whatsAppUrl } from "@/lib/site"

interface PageProps {
  params: Promise<{ locale: string; slug: string }>
}

export const dynamicParams = false

/** Same reason as the service pages: do not read the parent locale here. */
export function generateStaticParams() {
  return RECURSOS.map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const r = getRecurso(slug)
  if (!r) return {}
  return esOnlyMetadata({ path: recursoPath(r.slug), title: r.metaTitle, description: r.metaDescription })
}

/** One free resource: the download or the tool first, then how to use it. */
export default async function RecursoPage({ params }: PageProps) {
  const { locale, slug } = await params
  if (locale !== "es") notFound()
  const r = getRecurso(slug)
  if (!r) notFound()
  setRequestLocale(locale)

  const url = pageUrl(recursoPath(r.slug), "es")
  const workLd = {
    "@context": "https://schema.org",
    ...(r.file
      ? { "@type": "DigitalDocument", encodingFormat: r.file.mime }
      : {
          "@type": "WebApplication",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: 0, priceCurrency: "ARS" },
        }),
    "@id": `${url}#recurso`,
    name: r.name,
    description: r.metaDescription,
    url,
    inLanguage: "es-AR",
    isAccessibleForFree: true,
    ...(r.shots ? { image: pageUrl(r.shots[0].src, "es") } : {}),
    publisher: { "@id": ORG_ID },
  }
  const crumbs = breadcrumbJsonLd([
    ["Inicio", "/"],
    ["Recursos", RECURSOS_PATH],
    [r.name, recursoPath(r.slug)],
  ])

  // Sections change with the kind of resource, so they are numbered as they render.
  let section = 0
  const next = () => String(++section).padStart(2, "0")

  const download = r.file && (
    <a
      href={r.file.href}
      download
      className="group inline-flex items-center justify-center gap-3 bg-brand-green px-5 py-4 font-ed-sans font-semibold text-ink transition-colors duration-300 hover:bg-green-hover"
    >
      <Download className="h-5 w-5" aria-hidden />
      {r.file.label}
    </a>
  )

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-ed-sans">
      {[workLd, faqJsonLd("es", r.faq), crumbs].map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}
      <Header />

      <main className="pt-24 lg:pt-32">
        <section className="mx-auto max-w-[1440px] px-4 md:px-8 pb-14 lg:pb-20">
          <Reveal immediate className="grid grid-cols-12 gap-x-6 gap-y-8">
            <div className="ed-rise col-span-12 lg:col-span-3">
              <SectionIndex n="§" label="Recurso gratis" />
              <nav aria-label="Ruta" className="mt-4 ed-label text-gray-400">
                <Link href="/" className="transition-colors hover:text-brand-green">Inicio</Link>
                {" / "}
                <Link href={RECURSOS_PATH} className="transition-colors hover:text-brand-green">Recursos</Link>
              </nav>
            </div>
            <h1
              className="ed-rise col-span-12 lg:col-span-9 font-ed-display font-medium text-[clamp(32px,4.8vw,80px)] leading-[0.98] tracking-[-0.04em]"
              style={{ ["--i" as string]: 1 }}
            >
              {r.h1} <span className="ed-mark">{r.accent}</span>
            </h1>
            <p
              className="ed-rise col-span-12 lg:col-span-7 lg:col-start-4 font-ed-sans text-lg lg:text-xl leading-[1.55] text-gray-300 max-w-[62ch]"
              style={{ ["--i" as string]: 2 }}
            >
              {r.intro}
            </p>
            <div className="ed-rise col-span-12 lg:col-span-9 lg:col-start-4" style={{ ["--i" as string]: 3 }}>
              <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                {download}
                {r.example && (
                  <a
                    href={r.example.href}
                    download
                    className="inline-flex items-center justify-center gap-3 border border-gray-700 px-5 py-4 font-ed-sans font-semibold text-gray-100 transition-colors hover:border-gray-100"
                  >
                    {r.example.label}
                  </a>
                )}
              </div>
              <p className={`font-ed-sans text-[15px] text-gray-400 ${r.file ? "mt-4" : ""}`}>{r.note}</p>
            </div>
          </Reveal>
        </section>

        {r.tool && (
          <section className="bg-gray-900 border-y border-gray-800">
            <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-12 lg:py-16">
              {r.tool === "precio" ? <CalculadoraPrecio /> : <GeneradorQr />}
            </div>
          </section>
        )}

        {r.explain && (
          <section className="mx-auto max-w-[1440px] px-4 md:px-8 pt-16 lg:pt-24">
            <div className="grid grid-cols-12 gap-x-6 gap-y-8">
              <div className="col-span-12 lg:col-span-4">
                <SectionIndex n={next()} label="La cuenta" />
              </div>
              <div className="col-span-12 lg:col-span-8">
                <h2 className="font-ed-display text-2xl lg:text-4xl font-medium tracking-[-0.03em] leading-[1.1]">{r.explain.title}</h2>
                <p className="mt-6 border border-gray-700 bg-gray-900 px-5 py-4 font-ed-sans text-[17px] lg:text-xl leading-[1.5]">
                  {r.explain.formula}
                </p>
                {r.explain.body.map((p) => (
                  <p key={p} className="mt-5 font-ed-sans text-[17px] leading-[1.65] text-gray-300 max-w-[68ch]">{p}</p>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Real captures. On phones they scroll sideways, or the text would be unreadable. */}
        {r.shots && (
          <section className="bg-gray-900 border-y border-gray-800">
            <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-14 lg:py-20">
              <SectionIndex n={next()} label="Cómo es por dentro" />
              <div className="mt-10 space-y-14">
                {r.shots.map((s) => (
                  <figure key={s.src}>
                    <figcaption className="mb-4">
                      <h2 className="font-ed-display text-xl lg:text-2xl font-medium tracking-[-0.02em]">{s.title}</h2>
                      <p className="mt-1 font-ed-sans text-[16px] leading-[1.55] text-gray-300 max-w-[64ch]">{s.desc}</p>
                    </figcaption>
                    <div className="overflow-x-auto border border-gray-800 bg-white" tabIndex={0} role="group" aria-label={s.title}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.src} width={s.width} height={s.height} alt={s.alt} loading="lazy" className="block h-auto w-full min-w-[820px]" />
                    </div>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10">
            <div className="col-span-12 lg:col-span-4 lg:sticky lg:top-28 self-start">
              <SectionIndex n={next()} label={r.tool === "precio" ? "Qué número va en cada lugar" : r.tool ? "Cómo usarlo" : "Cómo usarla"} />
            </div>
            <ol className="col-span-12 lg:col-span-8 border-t border-gray-100/35">
              {r.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-gray-800 py-6">
                  <span className="ed-label text-gray-400 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 className="font-ed-display text-lg lg:text-[22px] font-medium tracking-[-0.02em] leading-[1.2]">{s.title}</h2>
                    <p className="mt-2 font-ed-sans text-[16px] leading-[1.6] text-gray-300 max-w-[62ch]">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {r.fits && r.notFits && (
          <section className="bg-gray-900 border-y border-gray-800">
            <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 lg:py-24">
              <SectionIndex n={next()} label="Cuándo alcanza y cuándo no" />
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                {[
                  { title: "Te alcanza si…", items: r.fits, Icon: Check, tone: "text-brand-green" },
                  { title: "Te va a quedar chica si…", items: r.notFits, Icon: X, tone: "text-gray-400" },
                ].map(({ title, items, Icon, tone }) => (
                  <div key={title}>
                    <h2 className="font-ed-display text-xl lg:text-2xl font-medium tracking-[-0.02em]">{title}</h2>
                    <ul className="mt-5 space-y-3">
                      {items.map((t) => (
                        <li key={t} className="flex gap-3 font-ed-sans text-[16px] leading-[1.55] text-gray-300">
                          <Icon className={`mt-1 h-4 w-4 shrink-0 ${tone}`} aria-hidden />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10">
            <div className="col-span-12 lg:col-span-4 lg:sticky lg:top-28 self-start">
              <SectionIndex n={next()} label="Preguntas frecuentes" />
            </div>
            <ol className="col-span-12 lg:col-span-8 border-t border-gray-100/35">
              {r.faq.map((f) => (
                <li key={f.q} className="border-b border-gray-800 py-6">
                  <h3 className="font-ed-display text-lg lg:text-[22px] font-medium tracking-[-0.02em] leading-[1.25]">{f.q}</h3>
                  <p className="mt-3 font-ed-sans text-[16px] leading-[1.65] text-gray-300 max-w-[68ch]">{f.a}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-gray-900 border-t border-gray-800">
          <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-14">
            <div>
              <h2 className="font-ed-display font-medium text-[clamp(28px,3.2vw,52px)] leading-[1.02] tracking-[-0.035em]">{r.cta.title}</h2>
              <p className="mt-5 font-ed-sans text-lg leading-[1.5] text-gray-300 max-w-[46ch]">{r.cta.body}</p>
              <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4">
                <a
                  href={whatsAppUrl(r.cta.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 bg-brand-green px-5 py-4 font-ed-sans font-semibold text-ink transition-colors duration-300 hover:bg-green-hover"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {r.cta.button}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                </a>
                <Link
                  href={r.cta.service.href}
                  className="inline-flex items-center justify-center border border-gray-700 px-5 py-4 font-ed-sans font-semibold text-gray-100 transition-colors hover:border-gray-100"
                >
                  {r.cta.service.label}
                </Link>
              </div>
            </div>
            <div>
              <SectionIndex n={next()} label="Para seguir leyendo" />
              <ul className="mt-6 border-t border-gray-100/35">
                {r.related.map((l) => (
                  <li key={l.href} className="border-b border-gray-800">
                    <Link href={l.href} className="group flex items-baseline justify-between gap-4 py-4 font-ed-sans text-[16px] leading-[1.45] text-gray-100">
                      <span className="group-hover:underline decoration-brand-green underline-offset-4">{l.label}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400 group-hover:text-brand-green" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
