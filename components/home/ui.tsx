import Image from "next/image"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Building blocks of the home page, which follows the commercial deck: one
 * idea per slide, a short headline and a photo. On desktop each slide fills
 * the screen in landscape; on phones it stacks with the photo on top.
 */

/**
 * Anchors: on desktop a slide lands flush with the top of the screen (its own
 * padding clears the header, so the global 5.5rem scroll-padding is cancelled);
 * on phones it lands right under the 4rem header.
 */
export const ANCHOR = "scroll-mt-[-1.5rem] lg:scroll-mt-[-5.5rem]"
export const SLIDE = `relative flex flex-col ${ANCHOR} lg:min-h-svh`
export const WRAP = "mx-auto w-full max-w-[1280px] px-4 md:px-8"

export function Title({
  as: Tag = "h2",
  className,
  children,
}: {
  as?: "h1" | "h2"
  className?: string
  children: ReactNode
}) {
  return (
    <Tag
      className={cn(
        "font-ed-display font-bold text-balance leading-[1.12] tracking-[-0.03em] text-[clamp(1.75rem,min(4.2vw,8svh),4rem)]",
        className,
      )}
    >
      {children}
    </Tag>
  )
}

/** Brand-green words inside a headline (`<v>` in the messages). */
export const green = (chunks: ReactNode) => <span className="text-brand-green">{chunks}</span>

/** Photo on one side and content on the other; photo on top on phones. */
export function SplitSlide({
  id,
  image,
  imageClassName,
  photo = "left",
  wide = false,
  className,
  children,
}: {
  id?: string
  image: string
  imageClassName?: string
  photo?: "left" | "right"
  wide?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={cn(
        SLIDE,
        "lg:grid",
        photo === "right" ? "lg:grid-cols-[56%_44%]" : wide ? "lg:grid-cols-[46%_54%]" : "lg:grid-cols-[34%_66%]",
        className,
      )}
    >
      <div
        className={cn(
          "relative h-[42svh] max-h-[420px] min-h-[240px] lg:h-auto lg:max-h-none",
          photo === "right" && "lg:order-last",
        )}
      >
        <Image
          src={image}
          alt=""
          fill
          sizes={photo === "right" || wide ? "(min-width: 1024px) 46vw, 100vw" : "(min-width: 1024px) 34vw, 100vw"}
          className={cn("object-cover", imageClassName)}
        />
      </div>
      <div
        className={cn(
          "flex flex-col justify-center px-4 py-14 md:px-8 lg:pb-14 lg:pt-28",
          // The outer edge lines up with the header's 1280px container.
          photo === "right"
            ? "lg:pl-[max(2rem,calc((100vw-1280px)/2+2rem))] lg:pr-12"
            : "lg:pl-16 lg:pr-[max(2rem,calc((100vw-1280px)/2+2rem))]",
        )}
      >
        {children}
      </div>
    </section>
  )
}

/** Photo card with its text over a dark gradient. The parent sets the size. */
export function PhotoCard({
  image,
  title,
  text,
  sizes,
  imageClassName,
  icon,
}: {
  image: string
  title: string
  text: string
  sizes: string
  imageClassName?: string
  icon?: ReactNode
}) {
  return (
    <>
      <Image
        src={image}
        alt=""
        fill
        sizes={sizes}
        className={cn(
          "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none",
          imageClassName,
        )}
      />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent from-20% to-black/90 to-80%" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white lg:p-5">
        <div className="min-w-0">
          <h3 className="font-ed-display text-[17px] font-bold leading-[1.2] tracking-[-0.02em] lg:text-[22px]">{title}</h3>
          <p className="mt-1 text-[15px] leading-[1.35] lg:text-[17px]">{text}</p>
        </div>
        {icon}
      </div>
    </>
  )
}
