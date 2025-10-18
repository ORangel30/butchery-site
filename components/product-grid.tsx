"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { MilkIcon as Cow, Drumstick, PiggyBankIcon as Pig, Leaf, Search, Star } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { products as allProducts } from "@/lib/data"

const CUT_TYPES = ["beef", "pork", "chicken", "lamb"] as const
type CutType = (typeof CUT_TYPES)[number]

export function ProductGrid() {
  const [query, setQuery] = useState("")
  const [types, setTypes] = useState<Set<CutType>>(new Set())
  const [price, setPrice] = useState<[number, number]>([8, 40])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allProducts.filter((p) => {
      const matchQ = !q || p.name.toLowerCase().includes(q)
      const matchT = types.size === 0 || types.has(p.type as CutType)
      const matchP = p.price >= price[0] && p.price <= price[1]
      return matchQ && matchT && matchP
    })
  }, [query, types, price])

  function toggleType(t: CutType) {
    setTypes((prev) => {
      const next = new Set(prev)
      if (next.has(t)) next.delete(t)
      else next.add(t)
      return next
    })
  }

  return (
    <div className="grid gap-6 md:grid-cols-[280px_1fr]">
      <aside className="hidden md:block">
        <FilterPanel
          query={query}
          setQuery={setQuery}
          types={types}
          toggleType={toggleType}
          price={price}
          setPrice={setPrice}
        />
      </aside>
      <div className="md:hidden">
        <Accordion type="single" collapsible>
          <AccordionItem value="filters">
            <AccordionTrigger>Filters</AccordionTrigger>
            <AccordionContent>
              <FilterPanel
                query={query}
                setQuery={setQuery}
                types={types}
                toggleType={toggleType}
                price={price}
                setPrice={setPrice}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <section aria-label="Products" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <Card
            key={p.id}
            className="group overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
          >
            <CardHeader>
              <CardTitle className="text-lg">{p.name}</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                  {p.badge}
                </Badge>
                <div
                  className="flex items-center gap-1 text-amber-500 text-sm"
                  aria-label={`${p.rating} out of 5 stars`}
                >
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-[13px] text-zinc-700">{p.rating.toFixed(1)}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                <Image
                  src={p.img || "/placeholder.svg"}
                  alt={p.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                {/* Removed: watermark/logo overlay on hover */}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">{p.weight}</div>
                <div className="text-base font-semibold">${p.price.toFixed(2)}</div>
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-zinc-600">
                {p.type === "beef" ? <Cow className="h-4 w-4" /> : null}
                {p.type === "pork" ? <Pig className="h-4 w-4" /> : null}
                {p.type === "chicken" ? <Drumstick className="h-4 w-4" /> : null}
                {p.type === "lamb" ? <Leaf className="h-4 w-4" /> : null}
                <span className="capitalize">{p.type}</span>
              </div>
              <Button size="sm" className="bg-rose-700 hover:bg-rose-800">
                Add to cart
              </Button>
            </CardFooter>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-lg border p-6 text-center text-sm text-muted-foreground">
            No products match your filters.
          </div>
        )}
      </section>
    </div>
  )
}

function FilterPanel({
  query,
  setQuery,
  types,
  toggleType,
  price,
  setPrice,
}: {
  query: string
  setQuery: (v: string) => void
  types: Set<CutType>
  toggleType: (t: CutType) => void
  price: [number, number]
  setPrice: (v: [number, number]) => void
}) {
  return (
    <div className="rounded-lg border p-4 space-y-5">
      <div className="space-y-2">
        <label htmlFor="search" className="text-sm font-medium">
          Search
        </label>
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <Input
            id="search"
            placeholder="e.g. ribeye"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-8"
          />
        </div>
      </div>
      <div className="space-y-2">
        <div className="text-sm font-medium">Type</div>
        <div className="grid grid-cols-2 gap-2">
          {CUT_TYPES.map((t) => (
            <label key={t} className="flex items-center gap-2 rounded border p-2">
              <Checkbox checked={types.has(t)} onCheckedChange={() => toggleType(t)} aria-label={`Filter ${t}`} />
              <span className="capitalize text-sm">{t}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium">Price range</div>
          <div className="text-sm text-muted-foreground">
            ${price[0]} – ${price[1]}
          </div>
        </div>
        <Slider
          min={5}
          max={60}
          step={1}
          value={[price[0], price[1]]}
          onValueChange={(v) => setPrice([v[0] ?? price[0], v[1] ?? price[1]])}
        />
      </div>
      <div className="text-xs text-muted-foreground">All meats are vacuum sealed and flash-frozen for freshness.</div>
    </div>
  )
}
