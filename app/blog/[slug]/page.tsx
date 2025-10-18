import { notFound } from "next/navigation"
import { posts } from "@/lib/posts"

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug)
  if (!post) return notFound()

  return (
    <main className="container px-4 md:px-6 py-12 md:py-16">
      <article className="prose prose-zinc max-w-3xl">
        <h1>{post.title}</h1>
        <p className="text-sm text-muted-foreground">{new Date(post.date).toLocaleDateString()}</p>
        {post.body.map((block, i) => {
          if (block.type === "p") return <p key={i}>{block.content}</p>
          if (block.type === "h2") return <h2 key={i}>{block.content}</h2>
          if (block.type === "ol")
            return (
              <ol key={i}>
                {block.items.map((it: string, idx: number) => (
                  <li key={idx}>{it}</li>
                ))}
              </ol>
            )
          return null
        })}
      </article>
    </main>
  )
}
