import Image from "next/image"

export function About() {
  return (
    <section aria-labelledby="about" className="relative">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/textures/wood.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30"
          priority={false}
        />
      </div>
      <div className="container px-4 md:px-6 py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
            <Image
              src="/placeholder.svg?height=720&width=960"
              alt="Our San Diego shop with a rustic butcher counter."
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="space-y-4">
            <h2 id="about" className="text-2xl md:text-3xl font-semibold tracking-tight">
              About San Diego Butcher Supply
            </h2>
            <p className="text-muted-foreground">
              Since day one, San Diego Butcher Supply has supported chefs, pitmasters, and home cooks with quality cuts,
              reliable tools, and seasoned expertise. What started as a small neighborhood shop has grown into a trusted
              source for premium meats and processing equipment across Southern California.
            </p>
            <p className="text-muted-foreground">
              We partner with small family farms who prioritize humane, sustainable practices. Our team hand-cuts
              everything in-house and shares recipes, tips, and techniques so you can turn great ingredients into
              unforgettable meals.
            </p>
            <ul className="grid grid-cols-2 gap-3 text-sm">
              <li className="rounded-lg border bg-white px-3 py-2">Ethically sourced</li>
              <li className="rounded-lg border bg-white px-3 py-2">Hand-cut daily</li>
              <li className="rounded-lg border bg-white px-3 py-2">Seasonings & supplies</li>
              <li className="rounded-lg border bg-white px-3 py-2">Workshops & tips</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
