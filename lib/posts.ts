type Block = { type: "p"; content: string } | { type: "h2"; content: string } | { type: "ol"; items: string[] }

export type Post = {
  slug: string
  title: string
  date: string
  excerpt: string
  body: Block[]
}

export const posts: Post[] = [
  {
    slug: "reverse-seared-ribeye",
    title: "Reverse-Seared Ribeye with Garlic Butter",
    date: "2025-07-12",
    excerpt: "A foolproof method for edge-to-edge pink ribeye with a crackly crust.",
    body: [
      { type: "p", content: "The reverse-sear technique gives you consistent doneness and a beautiful crust." },
      { type: "h2", content: "Steps" },
      {
        type: "ol",
        items: [
          "Season generously and rest.",
          "Roast at low temp until 10°F below target.",
          "Sear hard in cast iron with butter and aromatics.",
          "Rest and slice against the grain.",
        ],
      },
    ],
  },
  {
    slug: "how-to-trim-brisket",
    title: "How to Trim a Brisket for Low & Slow",
    date: "2025-06-20",
    excerpt: "Learn where to remove hard fat and how to shape for even cooking.",
    body: [
      { type: "p", content: "Trimming sets up your brisket for a clean bark and even cooking." },
      { type: "h2", content: "Tips" },
      {
        type: "ol",
        items: ['Leave ~1/4" of fat cap.', "Square the edges.", "Remove hard deposits that won’t render."],
      },
    ],
  },
]
