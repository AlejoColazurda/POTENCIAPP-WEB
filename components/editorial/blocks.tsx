import Image from "next/image"
import { ArrowUpRight, CalendarDays, Plus } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import type { Project } from "@/lib/projects"
import { BOOKING_URL } from "@/lib/site"
import { cn } from "@/lib/utils"

/** Blocks shared by the inner pages (services, towns, Argentina, Baradero). */

/** Questions closed by default, as on the home page. Native <details>: no JS. */
export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <div className={cn("border-b border-gray-700", className)}>
      {items.map((f) => (
        <details key={f.q} className="group border-t border-gray-700">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-semibold leading-[1.3] transition-colors hover:text-brand-green lg:text-xl [&::-webkit-details-marker]:hidden">
            <h3 className="font-ed-sans">{f.q}</h3>
            <Plus aria-hidden className="h-5 w-5 shrink-0 text-brand-green transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-[68ch] pb-6 pr-8 text-[17px] leading-[1.6] text-gray-300">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

/** Live client sites with their screenshot; each card opens the real site. */
export async function ProjectCards({ projects }: { projects: Project[] }) {
  const t = await getTranslations("portfolio.items")
  return (
    <ul
      className={cn(
        "mt-10 grid gap-5 sm:grid-cols-2",
        (projects.length === 3 || projects.length > 4) && "lg:grid-cols-3",
      )}
    >
      {projects.map((p) => (
        <li key={p.key}>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col border border-gray-700 bg-gray-900 transition-colors hover:border-brand-green"
          >
            <span className="relative block aspect-[16/10] overflow-hidden bg-gray-800">
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(min-width: 1280px) 600px, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
              />
            </span>
            <span className="flex flex-1 flex-col p-5">
              <span className="flex items-start justify-between gap-3">
                <strong className="font-ed-display text-lg font-bold leading-[1.2] tracking-[-0.02em]">
                  {t(`${p.key}.title`)}
                </strong>
                <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-brand-green" />
              </span>
              <span className="mt-2 text-[16px] leading-[1.5] text-gray-300">{t(`${p.key}.desc`)}</span>
              <span className="mt-auto pt-4 text-[14px] text-gray-400">{p.handle}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Green closing band: every inner page ends by offering the conversation. */
export async function ClosingCta({ waUrl }: { waUrl: string }) {
  const t = await getTranslations("home.contacto")
  const tContact = await getTranslations("contact")
  const button =
    "inline-flex min-h-14 items-center justify-center gap-3 px-6 text-center text-[17px] font-semibold transition-colors duration-200"
  return (
    <section className="bg-brand-green text-ink [&_:focus-visible]:outline-ink">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-4 py-14 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:py-20">
        <div>
          <h2 className="font-ed-display text-[clamp(1.75rem,3.2vw,3rem)] font-bold leading-[1.12] tracking-[-0.03em] text-balance">
            {t("title")}
          </h2>
          <p className="mt-3 text-lg leading-[1.4] lg:text-xl">{t("text")}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className={cn(button, "bg-ink text-white hover:bg-gray-700")}>
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            {tContact("ctaWhatsApp")}
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(button, "border-2 border-ink hover:bg-ink hover:text-white")}
          >
            <CalendarDays aria-hidden className="h-5 w-5 shrink-0" />
            {tContact("ctaBooking")}
          </a>
        </div>
      </div>
    </section>
  )
}
