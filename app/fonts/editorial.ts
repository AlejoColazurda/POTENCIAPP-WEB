import localFont from "next/font/local"

// Editorial system (public site): Unbounded for display, Inter Tight for
// reading. Kept apart from ./base because Next preloads every font of an
// imported module, and /admin and the root 404 don't use these.

export const unbounded = localFont({
  // One entry per weight instead of "300 800": text at 400 and 600 is meant to
  // resolve to 500 and 700, and a range would render it thinner.
  src: [
    { path: "./unbounded-latin.woff2", weight: "300" },
    { path: "./unbounded-latin.woff2", weight: "500" },
    { path: "./unbounded-latin.woff2", weight: "700" },
    { path: "./unbounded-latin.woff2", weight: "800" },
  ],
  variable: "--font-unbounded",
  display: "swap",
})

export const interTight = localFont({
  src: "./inter-tight-latin.woff2",
  variable: "--font-inter-tight",
  weight: "400 600",
  display: "swap",
})
