import localFont from "next/font/local"

// Self-hosted so the build never depends on what Google Fonts answers: with
// next/font/google, Turbopack fails at random when it returns
// `fonts.gstatic.com/l/font?kit=...` URLs instead of `/s/....woff2`.
//
// Each file is the variable font, "latin" subset (covers es/en/pt/fr). The
// weight range is the one the site was designed with: anything heavier is
// clamped to the top of the range, so don't widen it without checking the look.

export const inter = localFont({
  src: "./inter-latin.woff2",
  variable: "--font-inter",
  weight: "400 600",
  display: "swap",
})

export const spaceGrotesk = localFont({
  src: "./space-grotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "500 700",
  display: "swap",
})

export const jetbrainsMono = localFont({
  src: "./jetbrains-mono-latin.woff2",
  variable: "--font-jetbrains-mono",
  weight: "400 500",
  display: "swap",
})
