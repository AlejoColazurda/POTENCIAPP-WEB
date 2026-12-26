"use client"

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
} from "react"
import { ChevronDown } from "lucide-react"
import { Link, usePathname } from "@/i18n/navigation"
import { MegaPanelContent, type PanelId } from "@/components/mega-menu"
import { cn } from "@/lib/utils"

export type NavItem = {
  label: string
  /** Home sections that light this item up while in view. */
  spy?: readonly string[]
  /** Route prefixes that mark this item as the current page. */
  paths?: readonly string[]
} & ({ href: string; panel?: undefined } | { panel: PanelId; href?: undefined })

/** Intent delays: crossing the bar must not flash a panel open or shut. */
const OPEN_DELAY = 90
const CLOSE_DELAY = 200

/**
 * Desktop nav: plain links plus triggers that open a full-width panel
 * (disclosure pattern: a button with aria-expanded, not role="menu").
 * Mouse opens on hover; touch and keyboard toggle on click; Escape, leaving
 * or tabbing out closes. A single green rule slides along the bottom edge of
 * the bar: it marks the open panel, or else the current item (scroll-spy on
 * the home page).
 *
 * Hash hrefs stay plain <a> so they replace the hash instead of stacking
 * (`/#faq#contacto`). Page hrefs use next-intl Link for locale prefixes.
 */
export function SectionNav({
  items,
  open,
  onOpenChange,
}: {
  items: NavItem[]
  open: PanelId | null
  onOpenChange: (panel: PanelId | null) => void
}) {
  const pathname = usePathname()
  const [spied, setSpied] = useState(-1)
  const listRef = useRef<HTMLUListElement>(null)
  const [rule, setRule] = useState<{ left: number; width: number } | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const hoverOpenedAt = useRef(-Infinity)

  useEffect(() => {
    const sections = items
      .flatMap((it, i) => (it.spy ?? []).map((id) => ({ i, el: document.getElementById(id) })))
      .filter((s): s is { i: number; el: HTMLElement } => s.el !== null)
      .sort((a, b) => a.el.getBoundingClientRect().top - b.el.getBoundingClientRect().top)

    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.4
      let idx = -1
      sections.forEach((s, i) => {
        if (s.el.getBoundingClientRect().top <= line) idx = i
      })
      const last = sections.length - 1
      if (idx !== -1 && idx === last && sections[last].el.getBoundingClientRect().bottom < line) idx = -1
      setSpied(idx === -1 ? -1 : sections[idx].i)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [items])

  const pageIndex = items.findIndex((it) =>
    [...(it.paths ?? []), ...(it.href && !it.href.includes("#") ? [it.href] : [])].some(
      (p) => pathname === p || pathname.startsWith(`${p}/`),
    ),
  )
  const active = pageIndex !== -1 ? pageIndex : spied
  const openIndex = open ? items.findIndex((it) => it.panel === open) : -1
  const marked = openIndex !== -1 ? openIndex : active

  useLayoutEffect(() => {
    const li = listRef.current?.querySelectorAll<HTMLElement>(":scope > li:not([data-rule])")[marked]
    setRule(li ? { left: li.offsetLeft, width: li.offsetWidth } : null)
  }, [marked, items])

  useEffect(() => () => clearTimeout(timer.current), [])

  const close = useCallback(() => {
    clearTimeout(timer.current)
    onOpenChange(null)
  }, [onOpenChange])

  const onEnter = (panel: PanelId) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    clearTimeout(timer.current)
    if (open === panel) return
    timer.current = setTimeout(
      () => {
        hoverOpenedAt.current = performance.now()
        onOpenChange(panel)
      },
      open ? 0 : OPEN_DELAY,
    )
  }
  const onLeave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => onOpenChange(null), CLOSE_DELAY)
  }
  const onTrigger = (panel: PanelId) => {
    clearTimeout(timer.current)
    // A click right after the hover opened it means "open", not "close".
    const justHovered = performance.now() - hoverOpenedAt.current < 500
    onOpenChange(open === panel && !justHovered ? null : panel)
  }
  const onBlur = (e: FocusEvent<HTMLLIElement>) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close()
  }

  return (
    <ul ref={listRef} className="relative flex h-20 items-stretch gap-6 xl:gap-8">
      <li
        aria-hidden="true"
        role="presentation"
        data-rule
        className="pointer-events-none absolute -bottom-px h-0.5 bg-brand-green transition-[left,width,opacity] duration-300 ease-out motion-reduce:transition-none"
        style={{ left: rule?.left ?? 0, width: rule?.width ?? 0, opacity: rule ? 1 : 0 }}
      />
      {items.map((item, i) => {
        const isOpen = item.panel !== undefined && open === item.panel
        const className = cn(
          "relative flex h-full items-center gap-1 whitespace-nowrap text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green",
          i === marked ? "text-white" : "text-gray-100/80 hover:text-white",
        )

        if (item.panel) {
          const { panel } = item
          const panelId = `mega-${panel}`
          return (
            <li
              key={panel}
              onPointerEnter={onEnter(panel)}
              onPointerLeave={onLeave}
              onBlur={onBlur}
              onKeyDown={(e) => {
                if (e.key !== "Escape" || !isOpen) return
                close()
                e.currentTarget.querySelector("button")?.focus()
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => onTrigger(panel)}
                className={className}
              >
                {item.label}
                <ChevronDown
                  aria-hidden
                  className={cn("h-4 w-4 transition-transform duration-200", isOpen && "rotate-180")}
                />
              </button>
              {/* Fixed, not absolute: the list is the rule's positioning context.
                  The header starts at the viewport's origin, so this lands under
                  it whether or not its backdrop-filter is on. */}
              <div
                id={panelId}
                className={cn(
                  "fixed inset-x-0 top-20 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-y border-gray-700 bg-gray-950 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.9)]",
                  "transition-[opacity,translate,visibility] duration-200 ease-out motion-reduce:transition-none",
                  isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
                )}
              >
                <MegaPanelContent id={panel} onNavigate={close} />
              </div>
            </li>
          )
        }

        return (
          <li key={item.href}>
            {item.href.includes("#") ? (
              <a href={item.href} aria-current={i === active ? "true" : undefined} className={className}>
                {item.label}
              </a>
            ) : (
              <Link href={item.href} prefetch={false} aria-current={i === pageIndex ? "page" : undefined} className={className}>
                {item.label}
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}
