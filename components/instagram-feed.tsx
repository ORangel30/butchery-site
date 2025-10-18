import Image from "next/image"
import { Instagram } from "lucide-react"

const FEED = Array.from({ length: 8 }).map((_, i) => ({
  id: `ig-${i}`,
  href: "https://instagram.com/",
  src: `/placeholder.svg?height=600&width=600&query=close-up+meat+with+warm+lighting+${i + 1}`,
  alt: "Instagram post",
}))

export function InstagramFeed() {
  return (
    <section aria-labelledby="instagram" className="py-12 md:py-16">
      <div className="container px-4 md:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 id="instagram" className="text-2xl md:text-3xl font-semibold tracking-tight">
            Follow us on Instagram
          </h2>
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm hover:underline underline-offset-4"
          >
            <Instagram className="h-4 w-4" /> @sdbutchersupply
          </a>
        </div>
        <div className="grid gap-2 grid-cols-2 sm:grid-cols-4">
          {FEED.map((p) => (
            <a
              key={p.id}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden rounded-md"
            >
              <Image
                src={p.src || "/placeholder.svg"}
                alt={p.alt}
                width={600}
                height={600}
                className="object-cover w-full h-auto transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
