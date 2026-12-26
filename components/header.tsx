"use client"

import { useState, useEffect, useMemo, useCallback } from "react"
import { CalendarDays, Menu, X } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { Link, usePathname } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import { BrandWordmark } from "@/components/brand"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { LanguageSwitcher } from "@/components/language-switcher"
import { MenuAnchor, MobileMenuGroup, homeSectionHref, type PanelId } from "@/components/mega-menu"
import { SectionNav, type NavItem } from "@/components/section-nav"
import { whatsAppUrl } from "@/lib/site"

export { homeSectionHref }

/**
 * Feature branches flip their key to true when the route exists.
 * Do not add hrefs while the flag is false — those URLs 404.
 */
export const NAV_PAGE_LINKS = {
  precios: false,
  equipo: false,
  blog: true,
} as const

const PAGE_ITEMS = [
  { key: "precios", href: "/precios" },
  { key: "equipo", href: "/equipo" },
  { key: "blog", href: "/blog" },
] as const

export function Header() {
  const t = useTranslations("nav")
  const tMenu = useTranslations("megaMenu")
  const tContact = useTranslations("contact")
  const locale = useLocale()
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openPanel, setOpenPanel] = useState<PanelId | null>(null)
  const closeMobile = useCallback(() => setIsMobileMenuOpen(false), [])

  // The header can stay mounted across routes: close whatever was open.
  useEffect(() => {
    setOpenPanel(null)
    setIsMobileMenuOpen(false)
  }, [pathname])

  // The mobile menu scrolls on its own; growing into the desktop bar closes it.
  useEffect(() => {
    if (!isMobileMenuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    // Hides the floating WhatsApp button: the menu has its own (see ServicePicker).
    document.documentElement.dataset.menuOpen = ""
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobile()
    }
    window.addEventListener("keydown", onKey)
    const desktop = window.matchMedia("(min-width: 1024px)")
    desktop.addEventListener("change", closeMobile)
    return () => {
      document.body.style.overflow = previous
      delete document.documentElement.dataset.menuOpen
      window.removeEventListener("keydown", onKey)
      desktop.removeEventListener("change", closeMobile)
    }
  }, [isMobileMenuOpen, closeMobile])

  // Touch has no hover-out: a press outside the header closes the panel.
  // Escape works here too, because a panel opened by hover never takes focus.
  useEffect(() => {
    if (!openPanel) return
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest("header")) setOpenPanel(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPanel(null)
    }
    document.addEventListener("pointerdown", onDown)
    window.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onDown)
      window.removeEventListener("keydown", onKey)
    }
  }, [openPanel])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = useMemo<NavItem[]>(
    () => [
      { label: tMenu("servicesLabel"), panel: "servicios", spy: ["soluciones"], paths: ["/servicios"] },
      { label: t("proyectos"), href: homeSectionHref(pathname, locale, "proyectos"), spy: ["proyectos"] },
      {
        label: tMenu("companyLabel"),
        panel: "empresa",
        spy: ["garantia", "proceso", "faq"],
        paths: ["/antes-de-contratarnos", "/baradero", "/argentina", "/zonas"],
      },
      // Free resources exist in Spanish only.
      ...(locale === "es" ? [{ label: "Recursos", href: "/recursos" }] : []),
      ...PAGE_ITEMS.filter((item) => NAV_PAGE_LINKS[item.key]).map((item) => ({
        label: t(item.key),
        href: item.href,
      })),
    ],
    [t, tMenu, pathname, locale],
  )

  const contactoHref = homeSectionHref(pathname, locale, "contacto")
  const mobileLinkClass =
    "flex min-h-14 items-center border-b border-gray-800 py-3 text-[17px] font-semibold text-gray-100 transition-colors hover:text-brand-green"

  return (
    <>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none fixed inset-0 z-40 hidden bg-black/75 transition-opacity duration-200 lg:block",
          openPanel ? "opacity-100" : "opacity-0",
        )}
      />
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color] duration-300",
          openPanel || isMobileMenuOpen
            ? "border-gray-700 bg-gray-950"
            : isScrolled
              ? "border-gray-700 bg-gray-950/95 backdrop-blur-xl"
              : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="flex h-16 lg:h-20 items-center justify-between gap-4">
            <Link
              href="/"
              aria-label="PotenciApp"
              className="inline-flex shrink-0 items-center"
            >
              <BrandWordmark size="md" theme="dark" priority />
            </Link>

            <nav className="hidden lg:block" aria-label="Principal">
              <SectionNav items={navItems} open={openPanel} onOpenChange={setOpenPanel} />
            </nav>

            <div className="hidden shrink-0 items-center gap-4 lg:flex">
              <LanguageSwitcher />
              <a
                href={contactoHref}
                className="inline-flex h-11 items-center justify-center whitespace-nowrap bg-brand-green px-5 text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-white"
              >
                {t("ctaLong")}
              </a>
            </div>

            <div className="flex items-center gap-1 lg:hidden">
              <LanguageSwitcher />
              <button
                type="button"
                className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center text-gray-100"
                onClick={() => setIsMobileMenuOpen((v) => !v)}
                aria-label={isMobileMenuOpen ? t("close") : t("menu")}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "lg:hidden absolute top-full left-0 right-0 h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-gray-950 transition-[opacity,visibility] duration-200",
            isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0",
          )}
        >
          <nav className="flex flex-col px-4 pt-2 pb-10" aria-label="Mobile">
            {navItems.map((item) =>
              item.panel ? (
                <MobileMenuGroup key={item.panel} id={item.panel} label={item.label} onNavigate={closeMobile} />
              ) : (
                <MenuAnchor
                  key={item.href}
                  href={item.href}
                  onClick={closeMobile}
                  className={cn(
                    mobileLinkClass,
                    (pathname === item.href || pathname.startsWith(`${item.href}/`)) && "text-brand-green font-semibold",
                  )}
                >
                  {item.label}
                </MenuAnchor>
              ),
            )}
            <a
              href={contactoHref}
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-8 inline-flex h-14 shrink-0 items-center justify-center gap-3 bg-brand-green text-[17px] font-semibold text-ink"
            >
              <CalendarDays aria-hidden className="h-5 w-5" />
              {t("ctaLong")}
            </a>
            <a
              href={whatsAppUrl(tContact("waGreeting"))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobile}
              className="mt-3 inline-flex h-14 shrink-0 items-center justify-center gap-3 border border-gray-600 text-[17px] font-semibold text-gray-100"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {tContact("ctaWhatsApp")}
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}
