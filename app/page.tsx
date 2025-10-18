import Image from "next/image"
import { Suspense } from "react"

import { PromoBanner } from "@/components/promo-banner"
import { CountdownBanner } from "@/components/countdown-banner"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { TrustStrip } from "@/components/trust-strip"
import { SubscriptionSection } from "@/components/subscription-section"
import { ProductGrid } from "@/components/product-grid"
import { BoxConfigurator } from "@/components/box-configurator"
import SDLiveMap from "@/components/sd-live-map"
import { MeatCutGuide } from "@/components/meat-cut-guide"
import { Reviews } from "@/components/reviews"
import { InstagramFeed } from "@/components/instagram-feed"
import { NewsletterSection } from "@/components/newsletter-section"
import { About } from "@/components/about"
import { EmailCaptureDialog } from "@/components/email-capture-dialog"

export default function Page() {
  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <PromoBanner />
      <CountdownBanner />
      <SiteHeader />
      <main>
        <Hero />

        <section id="about" aria-labelledby="about" className="anchor">
          <About />
        </section>

        <section aria-labelledby="subscriptions" className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <h2 id="subscriptions" className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
              Curated Boxes & Subscriptions
            </h2>
            <SubscriptionSection />
          </div>
        </section>

        <section aria-labelledby="shop" className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div className="space-y-1">
                <h2 id="shop" className="text-2xl md:text-3xl font-semibold tracking-tight">
                  Shop Prime Cuts
                </h2>
                <p className="text-muted-foreground">Sustainably raised, expertly butchered, delivered fresh.</p>
              </div>
            </div>
            <TrustStrip className="mb-6" />
            <ProductGrid />
          </div>
        </section>

        <section aria-labelledby="build-a-box" className="py-12 md:py-16 bg-rose-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
              <div>
                <h2 id="build-a-box" className="text-2xl md:py-16 md:text-3xl font-semibold tracking-tight mb-2">
                  Build Your Own Box
                </h2>
                <p className="text-muted-foreground">
                  Customize your selection of cuts and we&apos;ll pack and ship it right to your door.
                </p>
                <div className="mt-6">
                  <BoxConfigurator />
                </div>
              </div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src="/placeholder.svg?height=720&width=960"
                  alt="Our butchers carefully curate each box by hand."
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  priority={false}
                />
              </div>
            </div>
          </div>
        </section>

        <MeatCutGuide />

        <Reviews />

        <section aria-labelledby="sd-map" className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <h2 id="sd-map" className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
              San Diego Live Map
            </h2>
            <SDLiveMap />
          </div>
        </section>

        <InstagramFeed />

        <NewsletterSection />
      </main>

      <footer className="border-t">
        <div className="container px-4 md:px-6 py-10 grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Image
                src="/images/logo-sdbs.png"
                alt="Butcher Supply logo"
                width={48}
                height={32}
                className="h-8 w-auto object-contain"
              />
              <div className="font-bold text-lg">Butcher Supply</div>
            </div>
            <p className="text-sm text-muted-foreground">
              Ethically sourced, expertly prepared. From our farms to your table.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-6 text-sm">
            <div className="space-y-2">
              <div className="font-medium">Shop</div>
              <ul className="space-y-1">
                <li>
                  <a href="#shop" className="hover:underline underline-offset-4">
                    All Cuts
                  </a>
                </li>
                <li>
                  <a href="#subscriptions" className="hover:underline underline-offset-4">
                    Boxes
                  </a>
                </li>
                <li>
                  <a href="#build-a-box" className="hover:underline underline-offset-4">
                    Build a Box
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-medium">Company</div>
              <ul className="space-y-1">
                <li>
                  <a href="#about" className="hover:underline underline-offset-4">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/faq" className="hover:underline underline-offset-4">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="/delivery" className="hover:underline underline-offset-4">
                    Delivery Policy
                  </a>
                </li>
                <li>
                  <a href="/blog" className="hover:underline underline-offset-4">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
          </nav>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Butcher Supply. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <Suspense>
        <EmailCaptureDialog />
      </Suspense>
    </div>
  )
}
