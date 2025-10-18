export const metadata = {
  title: "FAQ - San Diego Butcher Supply",
}

export default function FAQPage() {
  return (
    <main className="container px-4 md:px-6 py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight mb-6">Frequently Asked Questions</h1>
      <div className="prose prose-zinc max-w-3xl">
        <h3>How is my order packed?</h3>
        <p>We vacuum-seal and cold-pack your order with gel packs or dry ice depending on transit time.</p>
        <h3>Where do you ship?</h3>
        <p>We currently ship within the contiguous U.S. with 2–4 day delivery windows.</p>
        <h3>What is your return policy?</h3>
        <p>
          Due to the perishable nature of our products, we don’t accept returns, but if there’s an issue, contact us
          within 48 hours and we’ll make it right.
        </p>
      </div>
    </main>
  )
}
