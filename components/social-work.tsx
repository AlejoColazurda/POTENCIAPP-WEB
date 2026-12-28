"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Grid3x3 } from "lucide-react"
import { Reveal, SectionIndex } from "@/components/editorial/reveal"
import type { SocialCarousel, SocialWork as SocialWorkData } from "@/lib/servicios"
import { cn } from "@/lib/utils"

/**
 * Real social media work, shown the way people meet it: a profile grid inside
 * a phone and carousels you can swipe. The frame is ours, so it carries no
 * follower, like or comment counts: those would be invented.
 */
export function SocialWork({ work }: { work: SocialWorkData }) {
  return (
    <section className="border-y border-gray-800 bg-black">
      <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 lg:py-24">
        <Reveal>
          <div className="ed-rise">
            <SectionIndex n="§" label="Trabajos reales" />
          </div>
          <h2
            className="ed-rise mt-8 font-ed-display text-[clamp(1.75rem,3.2vw,3rem)] font-bold leading-[1.12] tracking-[-0.03em] text-balance"
            style={{ ["--i" as string]: 1 }}
          >
            {work.title} <span className="ed-mark">{work.accent}</span>
          </h2>
          <p
            className="ed-rise mt-6 max-w-[62ch] font-ed-sans text-lg leading-[1.55] text-gray-300"
            style={{ ["--i" as string]: 2 }}
          >
            {work.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          <figure className="md:col-span-2 lg:col-span-1">
            <div className="mx-auto w-full max-w-[340px] rounded-[2.75rem] border border-gray-700 bg-gray-900 p-2.5">
              <div className="overflow-hidden rounded-[2.2rem] bg-black">
                <div aria-hidden className="mx-auto mt-2.5 h-5 w-20 rounded-full bg-gray-900" />
                <div className="flex items-center gap-4 px-4 pb-5 pt-5">
                  <span className="shrink-0 rounded-full bg-[conic-gradient(from_210deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)] p-[2.5px]">
                    <span className="block rounded-full bg-black p-[2.5px]">
                      <Image
                        src={work.profile.logo}
                        alt=""
                        width={60}
                        height={60}
                        className="h-[60px] w-[60px] rounded-full object-cover"
                      />
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="font-ed-sans text-[16px] font-semibold text-gray-100">{work.profile.name}</p>
                    <p className="mt-0.5 font-ed-sans text-[13px] leading-[1.4] text-gray-300">{work.profile.bio}</p>
                  </div>
                </div>
                <div aria-hidden className="flex justify-center border-t border-gray-800 py-2.5">
                  <Grid3x3 className="h-5 w-5 text-gray-100" strokeWidth={1.75} />
                </div>
                <div className="grid grid-cols-3 gap-[2px] pb-8">
                  {work.grid.map((src) => (
                    <div key={src} className="relative aspect-square bg-gray-900">
                      <Image src={src} alt="" fill sizes="110px" className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <figcaption className="mx-auto mt-4 max-w-[340px] text-center font-ed-sans text-[14px] text-gray-400">
              {work.gridCaption}
            </figcaption>
          </figure>

          {work.carousels.map((c) => (
            <Carousel key={c.title} carousel={c} logo={work.profile.logo} name={work.profile.name} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Carousel({ carousel, logo, name }: { carousel: SocialCarousel; logo: string; name: string }) {
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const last = carousel.slides.length - 1

  const go = (to: number) => {
    const el = track.current
    if (!el) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollTo({ left: to * el.clientWidth, behavior: reduced ? "auto" : "smooth" })
  }

  const arrow =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-gray-100 transition-opacity md:flex hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green disabled:pointer-events-none disabled:opacity-0"

  return (
    <div role="group" aria-roledescription="carrusel" aria-label={carousel.title} className="min-w-0">
      <div className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">
        <div className="flex items-center gap-3 px-4 py-3">
          <Image src={logo} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
          <p className="font-ed-sans text-[14px] font-semibold text-gray-100">{name}</p>
        </div>

        <div className="relative">
          <ul
            ref={track}
            tabIndex={0}
            aria-label={`${carousel.title}: ${carousel.slides.length} imágenes`}
            onScroll={(e) => {
              const el = e.currentTarget
              setIndex(Math.min(last, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))))
            }}
            className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green [&::-webkit-scrollbar]:hidden"
          >
            {carousel.slides.map((slide) => (
              <li key={slide.src} className="relative aspect-square w-full shrink-0 snap-center">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 440px"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
          <span
            aria-hidden
            className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/70 px-2.5 py-1 font-ed-sans text-[12px] tabular-nums text-gray-100"
          >
            {index + 1}/{last + 1}
          </span>
          <button type="button" aria-label="Imagen anterior" disabled={index === 0} onClick={() => go(index - 1)} className={cn(arrow, "left-2")}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Imagen siguiente" disabled={index === last} onClick={() => go(index + 1)} className={cn(arrow, "right-2")}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div aria-hidden className="flex justify-center gap-1.5 py-3">
          {carousel.slides.map((slide, i) => (
            <span
              key={slide.src}
              className={cn("h-1.5 w-1.5 rounded-full transition-colors", i === index ? "bg-brand-green" : "bg-gray-600")}
            />
          ))}
        </div>
      </div>
      <h3 className="mt-5 font-ed-display text-lg font-medium leading-[1.2] tracking-[-0.02em] lg:text-xl">{carousel.title}</h3>
      <p className="mt-2 max-w-[48ch] font-ed-sans text-[16px] leading-[1.55] text-gray-300">{carousel.desc}</p>
    </div>
  )
}
