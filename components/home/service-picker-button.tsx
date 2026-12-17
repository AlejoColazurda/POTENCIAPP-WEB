"use client"

import type { ReactNode } from "react"
import { openServicePicker } from "@/lib/site"

/** Opens the floating WhatsApp service picker from server-rendered slides. */
export function ServicePickerButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" onClick={openServicePicker} className={className}>
      {children}
    </button>
  )
}
