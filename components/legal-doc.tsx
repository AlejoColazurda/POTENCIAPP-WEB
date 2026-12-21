import { Link } from "@/i18n/navigation"
import { LEGAL_PATHS, legalLang, type LegalDoc, type LegalDocKey } from "@/lib/legal-plataforma"

const NAV_LABELS: Record<"es" | "en", Record<LegalDocKey, string> & { home: string }> = {
  es: {
    home: "← Volver al inicio",
    privacidad: "Privacidad",
    terminos: "Términos",
    eliminacion: "Eliminación de datos",
  },
  en: {
    home: "← Back to home",
    privacidad: "Privacy",
    terminos: "Terms",
    eliminacion: "Data deletion",
  },
}

/** One legal document of the WhatsApp platform, on its own route. */
export function LegalDocPage({
  doc,
  current,
  locale,
}: {
  doc: LegalDoc
  current: LegalDocKey
  locale: string
}) {
  const labels = NAV_LABELS[legalLang(locale)]
  const keys = Object.keys(LEGAL_PATHS) as LegalDocKey[]

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="mx-auto max-w-[760px] px-4 py-16 md:px-8 lg:py-24">
        <Link
          href="/"
          className="font-mono text-[12px] uppercase tracking-wider text-gray-500 transition-colors hover:text-brand-green"
        >
          {labels.home}
        </Link>

        <nav className="mt-6 flex flex-wrap gap-2" aria-label="Legal">
          {keys.map((key) => (
            <Link
              key={key}
              href={LEGAL_PATHS[key]}
              aria-current={key === current ? "page" : undefined}
              className={
                key === current
                  ? "rounded-full border border-brand-green px-3 py-1 text-[13px] text-brand-green"
                  : "rounded-full border border-gray-800 px-3 py-1 text-[13px] text-gray-400 transition-colors hover:text-gray-100"
              }
            >
              {labels[key]}
            </Link>
          ))}
        </nav>

        <h1 className="mt-8 font-display text-4xl font-bold tracking-[-0.02em] lg:text-5xl">{doc.title}</h1>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-gray-500">{doc.updated}</p>
        <p className="mt-6 text-[15px] leading-relaxed text-gray-300">{doc.intro}</p>

        <div className="mt-10 space-y-8 border-l border-gray-800 pl-5">
          {doc.blocks.map((block) => (
            <section key={block.h}>
              <h2 className="font-display text-lg font-semibold text-gray-100">{block.h}</h2>
              {block.p.map((para) => (
                <p key={para} className="mt-2 text-[15px] leading-relaxed text-gray-300">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
