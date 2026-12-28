"use client"

import { useState, useRef, useEffect } from "react"
import { useLocale, useTranslations } from "next-intl"
import { Check, ChevronDown } from "lucide-react"
import { routing, type Locale } from "@/i18n/routing"
import { useRouter, usePathname } from "@/i18n/navigation"
import { cn } from "@/lib/utils"

export function LanguageSwitcher() {
  const locale = useLocale() as Locale
  const t = useTranslations("lang")
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    if (open) {
      document.addEventListener("mousedown", onClick)
      document.addEventListener("keydown", onKey)
    }
    return () => {
      document.removeEventListener("mousedown", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  function switchTo(next: Locale) {
    if (next === locale) {
      setOpen(false)
      return
    }
    // next-intl's locale-aware router: pathname here is already
    // without the locale prefix. Passing `locale` rewrites correctly,
    // including back to the default locale.
    router.replace(pathname, { locale: next })
    setOpen(false)
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("switcherLabel")}: ${locale.toUpperCase()}`}
        className="inline-flex h-11 min-w-11 items-center justify-center gap-1 text-[15px] font-medium uppercase text-gray-100/80 transition-colors hover:text-white"
      >
        {locale}
        <ChevronDown aria-hidden className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t("switcherLabel")}
          className="absolute right-0 top-[calc(100%+8px)] z-50 w-44 border border-gray-700 bg-gray-950 py-1.5 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.6)] animate-fade-in"
        >
          {routing.locales.map((code) => {
            const active = code === locale
            return (
              <li key={code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => switchTo(code)}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-3 px-4 text-[15px] transition-colors hover:bg-gray-800",
                    active ? "font-semibold text-gray-100" : "text-gray-300 hover:text-gray-100",
                  )}
                >
                  <span lang={code} className="flex-1 text-left">
                    {t(code)}
                  </span>
                  {active && <Check className="h-4 w-4 text-brand-green" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
