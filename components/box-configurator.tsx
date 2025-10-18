"use client"

import { useMemo, useState } from "react"
import { Minus, Plus, Check, Package } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

type Line = { id: string; name: string; pricePerLb: number; lbs: number }

const CATALOG: Line[] = [
  { id: "ribeye", name: "Ribeye Steak", pricePerLb: 22, lbs: 0 },
  { id: "brisket", name: "Beef Brisket", pricePerLb: 10, lbs: 0 },
  { id: "porkchop", name: "Pork Chop", pricePerLb: 8, lbs: 0 },
  { id: "chicken", name: "Chicken Thighs", pricePerLb: 6, lbs: 0 },
  { id: "lamb", name: "Lamb Shoulder", pricePerLb: 12, lbs: 0 },
]

const SHIPPING = 14

export function BoxConfigurator() {
  const [lines, setLines] = useState<Line[]>(CATALOG)
  const [name, setName] = useState("My Weekend Box")

  const totalLbs = useMemo(() => lines.reduce((s, l) => s + l.lbs, 0), [lines])
  const subtotal = useMemo(() => lines.reduce((s, l) => s + l.lbs * l.pricePerLb, 0), [lines])
  const discount = useMemo(() => (totalLbs >= 12 ? subtotal * 0.1 : totalLbs >= 8 ? subtotal * 0.05 : 0), [subtotal, totalLbs])
  const shipping = totalLbs >= 10 ? 0 : SHIPPING
  const total = subtotal - discount + shipping

  function setLbs(id: string, lbs: number) {
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, lbs: Math.max(0, Math.min(20, Number.isNaN(lbs) ? 0 : lbs)) } : l)))
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-3">
          <span>Customize your box</span>
          <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
            {totalLbs.toFixed(1)} lbs
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          {lines.map((l) => (
            <div key={l.id} className="grid grid-cols-[1fr_auto] items-center gap-3">
              <div className="min-w-0">
                <div className="font-medium truncate">{l.name}</div>
                <div className="text-xs text-muted-foreground">${l.pricePerLb}/lb</div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={() => setLbs(l.id, l.lbs - 0.5)} aria-label={`Decrease ${l.name}`}>
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  inputMode="decimal"
                  value={l.lbs}
                  onChange={(e) => setLbs(l.id, parseFloat(e.target.value))}
                  className="w-16 text-center"
                  aria-label={`${l.name} lbs`}
                />
                <Button variant="outline" size="icon" onClick={() => setLbs(l.id, l.lbs + 0.5)} aria-label={`Increase ${l.name}`}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-lg border p-4 bg-white">
          <div className="space-y-2">
            <Label htmlFor="box-name">Box name</Label>
            <Input id="box-name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="mt-4 space-y-2 text-sm">
            <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
            <Row label="Discount" value={`-$${discount.toFixed(2)}`} />
            <Row label="Shipping" value={shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`} />
            <div className="h-px bg-zinc-200 my-2" />
            <Row label="Total" value={`$${total.toFixed(2)}`} bold />
            <div className="text-xs text-muted-foreground">
              Save 5% at 8+ lbs, 10% at 12+ lbs. Free shipping at 10+ lbs.
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-sm text-emerald-700">
          <Check className="h-4 w-4" />
          Satisfaction guaranteed
        </div>
        <Button className="bg-rose-700 hover:bg-rose-800">
          <Package className="mr-2 h-4 w-4" />
          Add box to cart
        </Button>
      </CardFooter>
    </Card>
  )
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <div className={bold ? "font-medium" : ""}>{label}</div>
      <div className={bold ? "font-semibold" : ""}>{value}</div>
    </div>
  )
}
