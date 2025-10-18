export const metadata = {
  title: "Delivery Policy - San Diego Butcher Supply",
}

export default function DeliveryPolicyPage() {
  return (
    <main className="container px-4 md:px-6 py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight mb-6">Delivery Policy</h1>
      <div className="prose prose-zinc max-w-3xl">
        <p>
          Orders are processed within 1–2 business days. Transit typically takes 2–4 days depending on your location. We
          ship Monday–Wednesday to avoid weekend holds.
        </p>
        <h3>Packaging</h3>
        <p>All items are vacuum-sealed and insulated to maintain safe temperatures throughout transit.</p>
        <h3>Tracking</h3>
        <p>
          Once shipped, you’ll receive a tracking number. Please ensure someone is available to receive perishable
          packages.
        </p>
      </div>
    </main>
  )
}
