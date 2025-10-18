"use client"

import { useEffect, useMemo, useState } from "react"
import { Timer, X } from "lucide-react"
import { cn } from "@/lib/utils"

function getRemaining(target: Date) {
  const diff = target.getTime() - Date.now()
  const clamped = Math.max(0, diff)
  const d = Math.floor(clamped / (1000 * 60 * 60 * 24))
  const h = Math.floor((clamped / (1000 * 60 * 60)) % 24)
  const m = Math.floor((clamped / (1000 * 60)) % 60)
  const s = Math.floor((clamped / 1000) % 60)
  return { d, h, m, s, done: clamped === 0 }
}

export function CountdownBanner({
  targetISO = new Date(Date.now() + 1000 * 60 * 60 * 24 * 10).toISOString(),
  message = "Seasonal Specials end in",
  className,
}: { targetISO?: string; message?: string; className?: string }) {
  const [open, setOpen] = useState(true)
  const target = useMemo(() => new Date(targetISO), [targetISO])
  const [t, setT] = useState(getRemaining(target))

  useEffect(() => {
    const id = setInterval(() => setT(getRemaining(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  if (!open) return null

  return (
    <div className={cn("w-full bg-rose-800 text-white", className)}>
      <div className="container flex items-center justify-between gap-3 px-4 md:px-6 py-2">
        <div className="flex items-center gap-2">
          <Timer className="h-4 w-4" />
          <p className="text-sm">
            {message} {t.d}d {t.h}h {t.m}m {t.s}s
          </p>
        </div>
        <button
          aria-label="Dismiss countdown"
          className="rounded p-1 hover:bg-white/10 transition-colors"
          onClick={() => setOpen(false)}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
