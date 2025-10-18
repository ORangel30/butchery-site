"use client"

import { useState } from "react"
import { Beef, Flame, UtensilsCrossed } from "lucide-react"
import { cn } from "@/lib/utils"

type RegionKey = "chuck" | "rib" | "loin" | "round" | "brisket"

type Region = {
  key: RegionKey
  label: string
  desc: string
  cooking: string[]
  recipes: string[]
  // Simple rectangular regions mapped across a stylized body for clarity and accessibility
  shape: { x: number; y: number; w: number; h: number; rx?: number }
}

const REGIONS: Region[] = [
  {
    key: "chuck",
    label: "Chuck",
    desc: "Well-used shoulder muscles—big beefy flavor. Great for braises and grinds.",
    cooking: ["Braise low & slow", "Pressure cook", "Grind for burgers/chili"],
    recipes: ["Beef Chuck Pot Roast", "Smoky Shredded Beef", "Classic Chili"],
    shape: { x: 90, y: 120, w: 120, h: 110, rx: 10 },
  },
  {
    key: "rib",
    label: "Rib",
    desc: "Rich marbling and tenderness—prime steak territory.",
    cooking: ["High-heat sear", "Reverse sear", "Roast"],
    recipes: ["Ribeye with Garlic Butter", "Prime Rib Roast", "Korean-style Short Ribs"],
    shape: { x: 220, y: 120, w: 130, h: 110, rx: 10 },
  },
  {
    key: "loin",
    label: "Loin",
    desc: "Lean and tender—ideal for quick, high-heat cooking.",
    cooking: ["Grill hot & fast", "Pan sear", "Sous vide + sear"],
    recipes: ["Strip Steak with Herb Butter", "Tenderloin Medallions", "Garlic-Lime Skewers"],
    shape: { x: 360, y: 120, w: 160, h: 110, rx: 10 },
  },
  {
    key: "round",
    label: "Round",
    desc: "Lean working muscles—best sliced thin, roasted, or braised.",
    cooking: ["Roast & slice thin", "Braise", "Jerky"],
    recipes: ["Italian Beef Sandwiches", "Roast Beef", "Peppered Beef Jerky"],
    shape: { x: 530, y: 120, w: 140, h: 110, rx: 10 },
  },
  {
    key: "brisket",
    label: "Brisket",
    desc: "Collagen-rich breast—legendary for low-and-slow barbecue.",
    cooking: ["Smoke low & slow", "Braise", "Corned & simmer"],
    recipes: ["Texas-Style Smoked Brisket", "Red Wine Braised Brisket", "Classic Corned Beef"],
    shape: { x: 170, y: 240, w: 190, h: 80, rx: 10 },
  },
]

export function MeatCutGuide() {
  const [active, setActive] = useState<RegionKey>("rib")
  const a = REGIONS.find((r) => r.key === active) ?? REGIONS[0]

  return (
    <section aria-labelledby="cut-guide" className="py-12 md:py-16">
      <div className="container px-4 md:px-6">
        <div className="mb-6 space-y-2">
          <h2 id="cut-guide" className="text-2xl md:text-3xl font-semibold tracking-tight">
            Interactive Meat Cut Guide
          </h2>
          <p className="text-muted-foreground">
            Tap a region to learn about flavors, cooking methods, and ideal recipes.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
          {/* Diagram */}
          <div className="relative w-full overflow-hidden rounded-xl border bg-white">
            <div className="p-3">
              <SVGDiagram active={active} onSelect={setActive} />
            </div>
          </div>

          {/* Details */}
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-rose-800">
              <Beef className="h-4 w-4" />
              <span className="text-sm font-medium">{a.label}</span>
            </div>
            <p className="text-muted-foreground">{a.desc}</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border bg-white p-4">
                <div className="flex items-center gap-2 font-medium mb-2">
                  <Flame className="h-4 w-4 text-rose-700" />
                  Cooking methods
                </div>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  {a.cooking.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border bg-white p-4">
                <div className="flex items-center gap-2 font-medium mb-2">
                  <UtensilsCrossed className="h-4 w-4 text-rose-700" />
                  Recipes to try
                </div>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  {a.recipes.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Tip: Choose marbling for steaks (rib/loin), connective tissue for braises (chuck/brisket), and lean for
              slicing (round).
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function SVGDiagram({
  active,
  onSelect,
}: {
  active: RegionKey
  onSelect: (key: RegionKey) => void
}) {
  return (
    <svg
      viewBox="0 0 800 380"
      role="img"
      aria-label="Beef cut diagram with interactive regions"
      className="mx-auto h-auto w-full"
    >
      {/* Stylized body backdrop */}
      <g aria-hidden="true">
        <rect x="60" y="90" width="680" height="210" rx="36" className="fill-zinc-100" />
        {/* Head/legs accents to suggest a cow silhouette */}
        <rect x="30" y="130" width="60" height="70" rx="12" className="fill-zinc-100" />
        <rect x="660" y="260" width="24" height="70" rx="8" className="fill-zinc-100" />
        <rect x="140" y="260" width="24" height="70" rx="8" className="fill-zinc-100" />
      </g>

      {/* Interactive regions */}
      {REGIONS.map((region) => {
        const { x, y, w, h, rx = 8 } = region.shape
        const isActive = active === region.key
        return (
          <g key={region.key}>
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx={rx}
              className={cn(
                "cursor-pointer transition-all",
                isActive ? "fill-rose-600/80 stroke-rose-700" : "fill-rose-500/45 hover:fill-rose-600/60",
                "stroke-rose-700",
              )}
              strokeWidth={2}
              onClick={() => onSelect(region.key)}
              role="button"
              tabIndex={0}
              aria-label={region.label}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onSelect(region.key)
              }}
            />
            <text
              x={x + w / 2}
              y={y + h / 2}
              textAnchor="middle"
              dominantBaseline="central"
              className={cn(
                "select-none text-[12px] md:text-sm font-medium",
                isActive ? "fill-white" : "fill-zinc-900",
              )}
            >
              {region.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
