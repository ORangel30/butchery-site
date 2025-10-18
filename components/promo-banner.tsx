"use client"

import { X } from "lucide-react"
import { useEffect, useState } from "react"

export function PromoBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem("sdbs_promo_dismissed") === "1"
    if (!dismissed) setShow(true)
  }, [])

  if (!show) return null

  return (
    <div className="w-full bg-rose-700 text-white">
      <div className="container flex items-center justify-between gap-3 px-4 md:px-6 py-2">
        <p className="text-sm">Summer Grill Sale: 15% off ribeyes and briskets. Use code GRILL15 at checkout.</p>
        <button
          className="rounded p-1 hover:bg-white/10 transition-colors"
          aria-label="Dismiss promotion"
          onClick={() => {
            localStorage.setItem("sdbs_promo_dismissed", "1")
            setShow(false)
          }}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
