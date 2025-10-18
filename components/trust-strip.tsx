import { cn } from "@/lib/utils"
import { Leaf, ShieldCheck, Star, Truck } from 'lucide-react'

export function TrustStrip({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 md:grid-cols-4 gap-3", className)}>
      <TrustItem icon={<Leaf className="h-5 w-5 text-emerald-600" />} title="Grass-fed & pasture-raised" />
      <TrustItem icon={<ShieldCheck className="h-5 w-5 text-rose-700" />} title="USDA inspected facilities" />
      <TrustItem icon={<Star className="h-5 w-5 text-amber-500" />} title="4.9/5 from 2,100+ reviews" />
      <TrustItem icon={<Truck className="h-5 w-5 text-zinc-800" />} title="Cold-packed, 2–4 day delivery" />
    </div>
  )
}

function TrustItem({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border bg-white px-3 py-2 text-sm">
      {icon}
      <span className="font-medium">{title}</span>
    </div>
  )
}
