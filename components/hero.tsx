import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[60dvh] min-h-[440px] w-full overflow-hidden">
        <Image
          src="/placeholder.svg?height=1200&width=1920"
          alt="A rustic butcher&apos;s counter with curated cuts."
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/10" />
        <div className="absolute inset-0">
          <div className="container h-full px-4 md:px-6">
            <div className="flex h-full items-center">
              <div className="max-w-xl text-white space-y-4">
                <div className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs backdrop-blur">
                  San Diego Butcher Supply
                </div>
                <h1 className="text-3xl sm:text-5xl font-semibold leading-tight">
                  Elevate Every Meal with Heritage Cuts
                </h1>
                <p className="text-white/90 text-base sm:text-lg">
                  Premium, ethically sourced meats with the tools and know‑how to cook them right.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Button asChild className="bg-rose-700 hover:bg-rose-800">
                    <Link href="#shop">Shop Prime Cuts</Link>
                  </Button>
                  <Button asChild variant="secondary" className="bg-white/90 hover:bg-white text-zinc-900">
                    <Link href="#subscriptions">Explore Boxes</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-white/60 text-white hover:bg-white/10 bg-transparent"
                  >
                    <Link href="#build-a-box">Build Your Box</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
