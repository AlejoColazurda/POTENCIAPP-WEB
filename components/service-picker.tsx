"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowUpRight, X } from "lucide-react"
import { useTranslations } from "next-intl"
import { SERVICE_GROUPS } from "@/components/mega-menu"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { usePathname } from "@/i18n/navigation"
import { SERVICE_PATHS } from "@/lib/service-links"
import { OPEN_SERVICE_PICKER_EVENT, whatsAppUrl } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * Floating button, bottom-right on every page: pick a service and WhatsApp
 * opens with a message that already names it. No typing and no backend; the
 * visitor reads the text in WhatsApp and decides whether to send it.
 *
 * A bottom sheet on phones, a card above the button from `sm` up.
 */
export function ServicePicker() {
  const t = useTranslations("servicePicker")
  const tMenu = useTranslations("megaMenu")
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [nudge, setNudge] = useState(false)
  const openedOnce = useRef(false)
  const launcher = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  const close = useCallback(() => setOpen(false), [])

  // Gentle glow after 15 s to invite the click, cleared forever on first open.
  useEffect(() => {
    const id = setTimeout(() => {
      if (!openedOnce.current) setNudge(true)
    }, 15_000)
    return () => clearTimeout(id)
  }, [])

  // Other sections (contact, FAQ) open the picker through this event.
  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener(OPEN_SERVICE_PICKER_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_SERVICE_PICKER_EVENT, onOpen)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    openedOnce.current = true
    setNudge(false)
    const opener = document.activeElement as HTMLElement | null
    panel.current?.focus({ preventScroll: true })

    const phone = window.matchMedia("(max-width: 639px)").matches
    const previous = document.body.style.overflow
    if (phone) document.body.style.overflow = "hidden"

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      ;(opener ?? launcher.current)?.focus({ preventScroll: true })
    }
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (!panel.current?.contains(target) && !launcher.current?.contains(target)) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [open])

  const rowClass =
    "group/row flex min-h-12 items-center justify-between gap-3 rounded-lg px-3 py-2.5 font-ed-sans text-[15px] font-semibold text-gray-100 transition-colors hover:bg-gray-800 hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
  const arrow = (
    <ArrowUpRight
      aria-hidden
      className="h-4 w-4 shrink-0 text-gray-400 transition-all group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-brand-green"
    />
  )

  return (
    <>
      <div
        aria-hidden
        className={cn(
          "fixed inset-0 z-[75] bg-black/70 transition-opacity duration-200 sm:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <button
        ref={launcher}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t("close") : t("open")}
        aria-expanded={open}
        aria-controls="service-picker"
        className={cn(
          "[[data-menu-open]_&]:hidden fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-black border-2 border-gray-950 shadow-[0_8px_32px_rgba(34,242,58,0.45)] transition-all duration-300 hover:scale-105 active:scale-95",
          nudge && "animate-glow-pulse",
        )}
      >
        {open ? <X className="h-6 w-6" strokeWidth={2.5} /> : <WhatsAppIcon className="h-7 w-7" />}
      </button>

      <div
        ref={panel}
        id="service-picker"
        role="dialog"
        aria-label={t("title")}
        tabIndex={-1}
        className={cn(
          "fixed inset-x-0 bottom-0 z-[80] flex max-h-[85dvh] flex-col overflow-hidden rounded-t-2xl border-t border-gray-700 bg-gray-900 outline-none transition-[opacity,translate,visibility] duration-200 ease-out motion-reduce:transition-none",
          "sm:inset-x-auto sm:bottom-24 sm:right-5 sm:max-h-[min(640px,calc(100dvh-8rem))] sm:w-[380px] sm:rounded-2xl sm:border sm:shadow-[0_24px_80px_-12px_rgba(0,0,0,0.9)]",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0",
        )}
      >
        <div className="flex shrink-0 items-start gap-4 border-b border-gray-800 p-4">
          <div className="min-w-0 flex-1">
            <p className="font-ed-display text-lg font-medium leading-[1.15] tracking-[-0.02em] text-gray-100">
              {t("title")}
            </p>
            <p className="mt-1.5 font-ed-sans text-[14px] leading-[1.45] text-gray-300">{t("subtitle")}</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label={t("close")}
            className="-mr-1 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-gray-300 hover:text-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green sm:hidden"
          >
            <X className="h-5 w-5" strokeWidth={2.25} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:#444_transparent] [scrollbar-width:thin] px-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
          {SERVICE_GROUPS.map((group) => (
            <div key={group.key} className="mb-3">
              <p className="ed-label px-3 pb-1 text-gray-400">{tMenu(`groups.${group.key}`)}</p>
              <ul>
                {group.services.map((key) => {
                  const name = tMenu(`services.${key}.title`)
                  const current = pathname === SERVICE_PATHS[key]
                  return (
                    <li key={key}>
                      <a
                        href={whatsAppUrl(t("message", { service: name }))}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={close}
                        className={cn(rowClass, current && "bg-brand-green/10 text-brand-green ring-1 ring-brand-green/40")}
                      >
                        {name}
                        {arrow}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
          <a
            href={whatsAppUrl(t("messageOther"))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className={cn(rowClass, "border-t border-gray-800 rounded-t-none pt-3.5")}
          >
            {t("other")}
            {arrow}
          </a>
        </div>
      </div>
    </>
  )
}
