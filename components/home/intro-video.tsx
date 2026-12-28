"use client"

import { useRef, useState } from "react"
import { Play } from "lucide-react"

/**
 * Vertical company video. Only the poster loads with the page; the file is
 * requested when someone presses play, and the native controls appear then.
 */
export function IntroVideo({ label, playLabel }: { label: string; playLabel: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  const start = () => {
    setStarted(true)
    video.current?.focus()
    // If the browser refuses to play, the native controls are already there.
    video.current?.play().catch(() => {})
  }

  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[264px] overflow-hidden bg-black ring-1 ring-white/20 lg:h-[min(78svh,680px)] lg:w-auto lg:max-w-none">
      <video
        ref={video}
        src="/videos/presentacion.mp4"
        poster="/videos/presentacion.jpg"
        preload="none"
        playsInline
        controls={started}
        tabIndex={started ? 0 : -1}
        aria-label={label}
        className="h-full w-full object-contain"
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={playLabel}
          className="group absolute inset-0 flex cursor-pointer items-end justify-center pb-[26%] focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand-green"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-green text-ink transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none">
            <Play aria-hidden className="ml-1 h-9 w-9 fill-current" strokeWidth={1.5} />
          </span>
        </button>
      )}
    </div>
  )
}
