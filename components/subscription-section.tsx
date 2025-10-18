import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const boxes = [
  {
    id: "family",
    name: "Family Box",
    desc: "Balanced selection for weeknight dinners.",
    price: 139,
    img: "/placeholder.svg?height=900&width=1200",
    includes: ["Ribeyes", "Chicken thighs", "Pork chops", "Ground beef"],
  },
  {
    id: "keto",
    name: "Keto Box",
    desc: "High-protein, low-carb favorites.",
    price: 159,
    img: "/placeholder.svg?height=900&width=1200",
    includes: ["Sirloin", "Bacon", "Sausages", "Salmon (optional)"],
  },
  {
    id: "bbq",
    name: "BBQ Pit Box",
    desc: "For slow-smoked weekends and backyard feasts.",
    price: 179,
    img: "/placeholder.svg?height=900&width=1200",
    includes: ["Brisket", "Short ribs", "Pork shoulder", "Sausages"],
  },
]

export function SubscriptionSection() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {boxes.map((b) => (
        <Card
          key={b.id}
          className="group overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
        >
          <CardHeader>
            <CardTitle className="text-xl">{b.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{b.desc}</p>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
              <Image
                src={b.img || "/placeholder.svg"}
                alt={`${b.name} image`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              {/* Logo overlay swapped to new logo file */}
              <div className="pointer-events-none absolute right-2 bottom-2">
                <Image
                  src="/images/logo-sdbs.png"
                  alt=""
                  width={72}
                  height={72}
                  className="h-9 w-auto opacity-80 object-contain"
                />
              </div>
            </div>
            <ul className="mt-4 text-sm text-muted-foreground list-disc list-inside space-y-1">
              {b.includes.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </CardContent>
          <CardFooter className="flex items-center justify-between">
            <div className="text-lg font-semibold">${b.price}</div>
            <Button className="bg-rose-700 hover:bg-rose-800">Subscribe</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
