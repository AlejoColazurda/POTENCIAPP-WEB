import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowUpRight, Calculator, Download, QrCode } from "lucide-react"
import { setRequestLocale } from "next-intl/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal, SectionIndex } from "@/components/editorial/reveal"
import { Link } from "@/i18n/navigation"
import { breadcrumbJsonLd, esOnlyMetadata, pageUrl } from "@/lib/pages"
import { PARA_USAR, RECURSOS, RECURSOS_PATH, recursoPath } from "@/lib/recursos"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata(): Promise<Metadata> {
  return esOnlyMetadata({
    path: RECURSOS_PATH,
    title: "Herramientas gratis para emprendedores: planillas y modelos | PotenciApp",
    description:
      "Planillas de caja, stock y costos, modelos para completar, generador de QR y programas gratis para tu negocio o para programar. Sin registrarte.",
  })
}

/** Index of the free resources; Spanish only like the service pages. */
export default async function RecursosPage({ params }: PageProps) {
  const { locale } = await params
  if (locale !== "es") notFound()
  setRequestLocale(locale)

  const entries = [
    ...RECURSOS.map((r) => ({ name: r.name, url: pageUrl(recursoPath(r.slug), "es") })),
    ...PARA_USAR.flatMap((g) => g.items).map((p) => ({ name: p.title, url: pageUrl(p.href, "es") })),
  ]
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Herramientas y recursos gratis para emprendedores",
    itemListElement: entries.map((e, i) => ({ "@type": "ListItem", position: i + 1, ...e })),
  }
  const crumbs = breadcrumbJsonLd([
    ["Inicio", "/"],
    ["Recursos", RECURSOS_PATH],
  ])

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-ed-sans">
      {[listLd, crumbs].map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}
      <Header />
      <main className="pt-24 lg:pt-32">
        <section className="mx-auto max-w-[1440px] px-4 md:px-8 pb-16 lg:pb-24">
          <Reveal immediate className="grid grid-cols-12 gap-x-6 gap-y-8">
            <div className="ed-rise col-span-12 lg:col-span-3">
              <SectionIndex n="§" label="Recursos" />
              <Link href="/" className="mt-4 inline-block ed-label text-gray-400 transition-colors hover:text-brand-green">
                ← Volver al inicio
              </Link>
            </div>
            <h1
              className="ed-rise col-span-12 lg:col-span-9 font-ed-display font-medium text-[clamp(32px,4.8vw,80px)] leading-[0.98] tracking-[-0.04em]"
              style={{ ["--i" as string]: 1 }}
            >
              Herramientas gratis <span className="ed-mark">para emprender.</span>
            </h1>
            <p
              className="ed-rise col-span-12 lg:col-span-7 lg:col-start-4 font-ed-sans text-lg lg:text-xl leading-[1.55] text-gray-300 max-w-[62ch]"
              style={{ ["--i" as string]: 2 }}
            >
              Planillas, modelos, generadores y programas para usar hoy en tu negocio o en tu código. No tenés que registrarte ni dejar el email.
            </p>
          </Reveal>
        </section>

        <section className="bg-gray-900 border-y border-gray-800">
          <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-14 lg:py-20">
            <SectionIndex n="01" label="Herramientas" />
            <ul className="mt-8 border-t border-gray-100/35">
              {RECURSOS.map((r) => (
                <li key={r.slug} className="border-b border-gray-800">
                  <Link href={recursoPath(r.slug)} className="group grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-6 py-8 lg:py-10 items-center">
                    <div className="lg:col-span-6">
                      <span className="ed-label text-gray-400">{r.format}</span>
                      <h2 className="mt-2 font-ed-display text-2xl lg:text-4xl font-medium tracking-[-0.03em] leading-[1.1] group-hover:underline decoration-brand-green decoration-[3px] underline-offset-[6px]">
                        {r.name}
                      </h2>
                      <p className="mt-3 font-ed-sans text-[16px] lg:text-[17px] leading-[1.55] text-gray-300 max-w-[52ch]">{r.summary}</p>
                      <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-green">
                        {r.file ? <Download className="h-5 w-5" aria-hidden /> : r.tool === "qr" ? <QrCode className="h-5 w-5" aria-hidden /> : <Calculator className="h-5 w-5" aria-hidden />}
                        {r.file ? "Verla y descargarla" : r.tool === "qr" ? "Hacer un cartel" : "Hacer la cuenta"}
                      </span>
                    </div>
                    {r.shots && (
                      <div className="lg:col-span-6 overflow-hidden border border-gray-800 bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={r.shots[0].src} width={r.shots[0].width} height={r.shots[0].height} alt={r.shots[0].alt} className="block h-auto w-full" />
                      </div>
                    )}
                    {r.preview && (
                      <dl className="lg:col-span-6 divide-y divide-gray-800 border border-gray-800 bg-gray-950 px-6 lg:px-8">
                        {r.preview.map((p) => (
                          <div key={p.label} className="flex items-baseline justify-between gap-4 py-5">
                            <dt className="font-ed-sans text-[16px] text-gray-300">{p.label}</dt>
                            <dd className="font-ed-display text-2xl lg:text-3xl font-medium tracking-[-0.03em] tabular-nums">{p.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {PARA_USAR.map((g, i) => (
        <section key={g.title} className="mx-auto max-w-[1440px] px-4 md:px-8 pt-14 lg:pt-20 last:pb-14 lg:last:pb-20">
          <SectionIndex n={String(i + 2).padStart(2, "0")} label={g.title} />
          <ul className="mt-8 border-t border-gray-100/35">
            {g.items.map((p) => (
              <li key={p.href} className="border-b border-gray-800">
                <Link href={p.href} className="group grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-2 py-6 items-baseline">
                  <span className="md:col-span-2 ed-label text-gray-400">{p.kind}</span>
                  <h2 className="md:col-span-5 font-ed-display text-xl lg:text-2xl font-medium tracking-[-0.02em] group-hover:underline decoration-brand-green decoration-[3px] underline-offset-[6px]">
                    {p.title}
                  </h2>
                  <p className="md:col-span-4 font-ed-sans text-[16px] leading-[1.55] text-gray-300">{p.desc}</p>
                  <ArrowUpRight className="hidden md:block md:col-span-1 h-5 w-5 justify-self-end text-gray-400 transition-all group-hover:text-brand-green" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        ))}
      </main>
      <Footer />
    </div>
  )
}
