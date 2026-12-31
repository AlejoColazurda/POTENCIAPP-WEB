"use client"

import NextLink from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { ArrowUpRight, Clock } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import type { BlogCardPost } from "@/lib/blog/types"
import { formatBlogDate } from "@/lib/blog/urls"
import { BlogCover } from "./cover"

interface BlogCardProps {
  post: BlogCardPost
  featured?: boolean
  /** h2 on the index (right under the h1), h3 inside a titled section. */
  as?: "h2" | "h3"
}

export function BlogCard({ post, featured = false, as: Heading = "h3" }: BlogCardProps) {
  const t = useTranslations("blogUi")
  const locale = useLocale()
  const authorName = post.author.name?.trim() || t("roleTeam")

  // An article without a translation only has its Spanish URL. Linking to
  // /en/blog/… would send Google to a copy it cannot index; readers in another
  // language are still taken to their own version by the middleware.
  const CardLink = post.translated === false ? NextLink : Link

  return (
    <CardLink
      href={`/blog/${post.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-none border border-[#1A1A1A] bg-[#111111] shadow-lg transition-colors hover:border-[#22F23A]/50 focus-visible:outline-none",
        featured && "lg:grid lg:grid-cols-2",
      )}
    >
      <BlogCover
        src={post.coverImage}
        alt={post.title}
        label={t(`categories.${post.category}.label`)}
        sizes={featured ? "(min-width: 1280px) 608px, (min-width: 1024px) 50vw, 100vw" : "(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
        priority={featured}
        className={featured ? "lg:h-full lg:min-h-[280px]" : undefined}
        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-[#B8B8B8]">
            <span className="rounded-none border border-[#22F23A]/30 bg-[#22F23A]/10 px-3 py-1 font-semibold text-[#22F23A]">
              {t(`categories.${post.category}.short`)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              <span>{t("readingTime", { time: post.readingTime })}</span>
            </span>
            <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt, locale, featured ? "long" : "short")}</time>
          </div>

          <Heading
            className={cn(
              "font-display font-bold leading-snug text-[#F5F5F5] transition-colors group-hover:text-[#22F23A]",
              featured ? "text-xl sm:text-2xl lg:text-[28px]" : "mb-2.5 line-clamp-3 text-base sm:text-lg",
            )}
          >
            {post.title}
          </Heading>

          <p className={cn("mt-3 text-sm leading-relaxed text-[#B8B8B8]", featured ? "line-clamp-3" : "line-clamp-2")}>
            {post.summary}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#1A1A1A] pt-5">
          <span className="truncate text-xs font-medium text-[#B8B8B8]">{authorName}</span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#22F23A]">
            {t("read")}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </div>
      </div>
    </CardLink>
  )
}
