import { Star } from "lucide-react"

type Review = { id: string; name: string; text: string; rating: number }

const REVIEWS: Review[] = [
  { id: "r1", name: "Jordan P.", text: "Best ribeyes I’ve ever grilled. Incredible marbling and flavor.", rating: 5 },
  {
    id: "r2",
    name: "Nina C.",
    text: "Fast delivery, perfect packaging, and the chicken thighs were juicy!",
    rating: 5,
  },
  { id: "r3", name: "Marco D.", text: "The curated BBQ box made my weekend cookout effortless.", rating: 5 },
]

export function Reviews() {
  return (
    <section aria-labelledby="reviews" className="py-12 md:py-16">
      <div className="container px-4 md:px-6">
        <h2 id="reviews" className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
          Customer Reviews
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <div key={r.id} className="rounded-lg border bg-white p-4">
              <div className="flex items-center gap-1 text-amber-500 mb-2">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-zinc-800">{r.text}</p>
              <div className="mt-3 text-xs text-muted-foreground">— {r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
