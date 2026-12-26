"use client"

import { useState, useEffect, useMemo, useCallback } from "react"
import { Menu, X, ArrowRight } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { Link, usePathname } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import { BrandWordmark } from "@/components/brand"
import { LanguageSwitcher } from "@/components/language-switcher"
import { MenuAnchor, MobileMenuGroup, homeSectionHref, type PanelId } from "@/components/mega-menu"
import { SectionNav, type NavItem } from "@/components/section-nav"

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
    const desktop = window.matchMedia("(min-width: 1024px)")
    desktop.addEventListener("change", closeMobile)
    return () => {
      document.body.style.overflow = previous
      desktop.removeEventListener("change", closeMobile)
    }
  }, [isMobileMenuOpen, closeMobile])

  // Touch has no hover-out: a press outside the header closes the panel.
  useEffect(() => {
    if (!openPanel) return
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest("header")) setOpenPanel(null)
    }
    document.addEventListener("pointerdown", onDown)
    return () => document.removeEventListener("pointerdown", onDown)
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
    "flex min-h-12 items-center text-base font-medium text-gray-100 hover:text-brand-green py-3 border-b border-gray-800 transition-colors"

  return (
    <>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none fixed inset-0 z-40 hidden bg-black/60 transition-opacity duration-200 lg:block",
          openPanel ? "opacity-100" : "opacity-0",
        )}
      />
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          openPanel || isMobileMenuOpen
            ? "bg-gray-950 border-b border-gray-800"
            : isScrolled
              ? "bg-gray-950/95 backdrop-blur-xl border-b border-gray-800"
              : "bg-transparent border-b border-transparent",
        )}
      >
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="flex h-16 lg:h-20 items-center justify-between gap-4">
            <Link
              href="/"
              aria-label="PotenciApp"
              className="group inline-flex items-center transition-transform duration-300 hover:scale-[1.02]"
            >
              <BrandWordmark size="md" theme="dark" priority />
            </Link>

            <nav className="hidden lg:block" aria-label="Principal">
              <SectionNav items={navItems} open={openPanel} onOpenChange={setOpenPanel} />
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <LanguageSwitcher compact />
              <a
                href={contactoHref}
                className="inline-flex items-center justify-center gap-2 px-4 lg:px-5 min-h-11 h-11 rounded-lg bg-brand-green text-black font-semibold text-sm hover:bg-green-hover hover:shadow-[0_0_24px_rgba(34,242,58,0.4)] transition-all duration-300 active:scale-[0.98]"
              >
                {t("ctaLong")}
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </a>
            </div>

            <div className="lg:hidden flex items-center gap-2">
              <LanguageSwitcher compact />
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center text-gray-100"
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
              className="mt-6 inline-flex shrink-0 items-center justify-center gap-2 h-12 rounded-lg bg-brand-green text-black font-semibold"
            >
              {t("ctaLong")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}
