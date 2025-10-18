import Link from "next/link"
import { posts } from "@/lib/posts"

export const metadata = {
  title: "Blog - Recipes & Butcher Tips",
}

export default function BlogIndex() {
  return (
    <main className="container px-4 md:px-6 py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight mb-6">Recipes & Butcher Tips</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <article key={p.slug} className="rounded-lg border bg-white p-4">
            <h2 className="text-xl font-semibold">
              <Link href={`/blog/${p.slug}`} className="hover:underline underline-offset-4">
                {p.title}
              </Link>
            </h2>
            <p className="text-sm text-muted-foreground mt-2 line-clamp-3">{p.excerpt}</p>
            <div className="text-xs text-muted-foreground mt-3">{new Date(p.date).toLocaleDateString()}</div>
          </article>
        ))}
      </div>
    </main>
  )
}
