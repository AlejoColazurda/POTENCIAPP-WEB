import createNextIntlPlugin from "next-intl/plugin"

const withNextIntl = createNextIntlPlugin("./i18n/request.ts")

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // AVIF first: about a third lighter than WebP on the home photos.
    formats: ["image/avif", "image/webp"],
    // Half the default list: fewer files to generate and a shorter srcset.
    deviceSizes: [640, 828, 1200, 1920],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "i.pravatar.cc" },
      { protocol: "https", hostname: "cdn.simpleicons.org" },
    ],
  },
}

export default withNextIntl(nextConfig)
