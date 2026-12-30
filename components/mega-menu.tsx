"use client"

import { useState, type ReactNode } from "react"
import Image from "next/image"
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { Link, usePathname } from "@/i18n/navigation"
import { routing } from "@/i18n/routing"
import { BARADERO_PATH, TRUST_PATH } from "@/lib/company"
import { SERVICE_PATHS, serviceRowId, type ServiceKey } from "@/lib/service-links"
import { FEATURED_PROJECT } from "@/lib/projects"
import { BOOKING_URL, CONTACT_EMAIL, whatsAppUrl } from "@/lib/site"
import { cn } from "@/lib/utils"

export type PanelId = "servicios" | "empresa"

type MenuLink = { key: string; title: string; desc?: string; href: string }
type MenuGroup = { key: string; title: string; links: MenuLink[] }

/** "Automatizaciones" shares its page with "IA", so the menu lists them once. */
export const SERVICE_GROUPS: { key: string; services: ServiceKey[] }[] = [
  { key: "desarrollo", services: ["sitios", "ecommerce", "apps", "sistemas"] },
  { key: "ventas", services: ["redes", "marketing", "mercadolibre"] },
  { key: "tecnologia", services: ["ia", "ciberseguridad", "infraestructura", "consultoria"] },
]

export function homeSectionHref(pathname: string, locale: string, id: string) {
  if (pathname === "/") return `#${id}`
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`
  return `${prefix}/#${id}`
}

/** Content of both panels, shared by the desktop panels and the mobile accordion. */
function useMenuGroups(): Record<PanelId, MenuGroup[]> {
  const t = useTranslations("megaMenu")
  const tContact = useTranslations("contact")
  const locale = useLocale()
  const pathname = usePathname()
  const section = (id: string) => homeSectionHref(pathname, locale, id)
  const es = locale === "es"

  const company = (key: string, href: string): MenuLink => ({
    key,
    title: t(`company.${key}.title`),
    desc: t(`company.${key}.desc`),
    href,
  })

  return {
    servicios: SERVICE_GROUPS.map((g) => ({
      key: g.key,
      title: t(`groups.${g.key}`),
      links: g.services.map((key) => ({
        key,
        title: t(`services.${key}.title`),
        desc: t(`services.${key}.desc`),
        href: es ? SERVICE_PATHS[key] : section(serviceRowId(key)),
      })),
    })),
    empresa: [
      {
        key: "trabajo",
        title: t("groups.trabajo"),
        links: [
          company("proceso", section("proceso")),
          company("garantia", section("garantia")),
          company("confianza", TRUST_PATH),
          company("faq", section("faq")),
        ],
      },
      {
        key: "nosotros",
        title: t("groups.nosotros"),
        links: [
          company("equipo", section("equipo")),
          company("baradero", BARADERO_PATH),
          // The national page exists in Spanish only.
          ...(es ? [company("argentina", "/argentina")] : []),
        ],
      },
      {
        key: "contacto",
        title: t("groups.contacto"),
        links: [
          company("whatsapp", whatsAppUrl(tContact("waGreeting"))),
          company("reunion", BOOKING_URL),
          { key: "email", title: t("company.email.title"), desc: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
        ],
      },
    ],
  }
}

/** Every service: the Spanish index page, or the home section elsewhere. */
function useAllServicesHref() {
  const locale = useLocale()
  const pathname = usePathname()
  return locale === "es" ? "/servicios" : homeSectionHref(pathname, locale, "soluciones")
}

/** Anchors stay plain <a> (see SectionNav); pages go through the localized Link. */
export function MenuAnchor({
  href,
  className,
  onClick,
  children,
}: {
  href: string
  className?: string
  onClick?: () => void
  children: ReactNode
}) {
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
      </a>
    )
  }
  if (href.includes("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    )
  }
  return (
    // Menus stay mounted while closed: prefetching would load every page they list.
    <Link href={href} prefetch={false} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"

/** Inside of a desktop panel: grouped links, a featured card and a footer bar. */
export function MegaPanelContent({ id, onNavigate }: { id: PanelId; onNavigate: () => void }) {
  const t = useTranslations("megaMenu")
  const tPortfolio = useTranslations("portfolio")
  const pathname = usePathname()
  const groups = useMenuGroups()[id]
  const allServices = useAllServicesHref()

  return (
    <div className="mx-auto max-w-[1280px] px-4 md:px-8">
      <div className="grid grid-cols-12 gap-x-10 py-10">
        <div className="col-span-9 grid grid-cols-3 gap-x-8">
          {groups.map((group) => (
            <div key={group.key}>
              <p className="ed-label border-b border-gray-700 pb-3 text-gray-400">{group.title}</p>
              <ul className="mt-3 -mx-3">
                {group.links.map((link) => (
                  <li key={link.key}>
                    <MenuAnchor
                      href={link.href}
                      onClick={onNavigate}
                      className={cn(
                        "group/link block px-3 py-2.5 transition-colors hover:bg-gray-800",
                        focusRing,
                      )}
                    >
                      <span
                        className={cn(
                          "block text-base font-semibold",
                          pathname === link.href ? "text-brand-green" : "text-gray-100",
                        )}
                      >
                        {link.title}
                      </span>
                      {link.desc && (
                        <span className="mt-0.5 block text-sm leading-[1.4] text-gray-300">{link.desc}</span>
                      )}
                    </MenuAnchor>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="col-span-3">
          {id === "servicios" ? (
            <a
              href={FEATURED_PROJECT.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onNavigate}
              className={cn(
                "group/card block border border-gray-700 transition-colors hover:border-gray-400",
                focusRing,
              )}
            >
              <span className="relative block aspect-[16/10] overflow-hidden">
                <Image
                  src={FEATURED_PROJECT.image}
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover object-top"
                />
              </span>
              <span className="block p-4">
                <span className="ed-label text-gray-400">{t("featuredLabel")}</span>
                <span className="mt-1 flex items-center justify-between gap-2 text-base font-semibold text-gray-100">
                  {tPortfolio(`items.${FEATURED_PROJECT.key}.title`)}
                  <ArrowUpRight
                    aria-hidden
                    className="h-4 w-4 shrink-0 text-gray-400 group-hover/card:text-brand-green"
                  />
                </span>
                <span className="mt-0.5 block text-sm leading-[1.4] text-gray-300">
                  {t("featuredDesc")}
                </span>
              </span>
            </a>
          ) : (
            <MenuAnchor
              href={TRUST_PATH}
              onClick={onNavigate}
              className={cn(
                "group/card flex h-full flex-col justify-between gap-8 border border-gray-700 p-6 transition-colors hover:border-gray-400",
                focusRing,
              )}
            >
              <span className="font-ed-display text-xl font-medium leading-[1.15] tracking-[-0.02em] text-gray-100">
                {t("promise")}
              </span>
              <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-brand-green">
                {t("promiseCta")}
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 shrink-0 transition-transform group-hover/card:translate-x-1"
                />
              </span>
            </MenuAnchor>
          )}
        </div>
      </div>

      {id === "servicios" && (
        <div className="flex items-center justify-between gap-6 border-t border-gray-700 py-5 text-[15px]">
          <MenuAnchor
            href={allServices}
            onClick={onNavigate}
            className={cn(
              "group/all inline-flex items-center gap-2 rounded font-semibold text-gray-100 hover:text-brand-green",
              focusRing,
            )}
          >
            {t("allServices")}
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover/all:translate-x-1" />
          </MenuAnchor>
          <p className="text-gray-300">
            {t("unsure")}{" "}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onNavigate}
              className={cn(
                "rounded font-semibold text-gray-100 underline decoration-brand-green decoration-2 underline-offset-4 hover:text-brand-green",
                focusRing,
              )}
            >
              {t("company.reunion.title")}
            </a>
          </p>
        </div>
      )}
    </div>
  )
}

/** Same links as the desktop panel, as an accordion row of the mobile menu. */
export function MobileMenuGroup({
  id,
  label,
  onNavigate,
}: {
  id: PanelId
  label: string
  onNavigate: () => void
}) {
  const t = useTranslations("megaMenu")
  const groups = useMenuGroups()[id]
  const allServices = useAllServicesHref()
  const [open, setOpen] = useState(false)
  const panelId = `mobile-${id}`

  return (
    <div className="border-b border-gray-800">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex min-h-14 w-full items-center justify-between py-3 text-left text-[17px] font-semibold text-gray-100",
          focusRing,
        )}
      >
        {label}
        <ChevronDown aria-hidden className={cn("h-5 w-5 text-gray-400 transition-transform", open && "rotate-180")} />
      </button>
      <div id={panelId} hidden={!open} className="pb-5">
        {groups.map((group) => (
          <div key={group.key} className="mt-4 first:mt-1">
            <p className="ed-label text-gray-400">{group.title}</p>
            <ul className="mt-1">
              {group.links.map((link) => (
                <li key={link.key}>
                  <MenuAnchor
                    href={link.href}
                    onClick={onNavigate}
                    className={cn(
                      "flex min-h-11 items-center text-base text-gray-100 hover:text-brand-green",
                      focusRing,
                    )}
                  >
                    {link.title}
                  </MenuAnchor>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {id === "servicios" && (
          <MenuAnchor
            href={allServices}
            onClick={onNavigate}
            className={cn(
              "mt-3 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-brand-green",
              focusRing,
            )}
          >
            {t("allServices")}
            <ArrowRight aria-hidden className="h-4 w-4" />
          </MenuAnchor>
        )}
      </div>
    </div>
  )
}
