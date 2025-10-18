"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

export function NewsletterSection() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const email = new FormData(form).get("email") as string
    setLoading(true)
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })
    setLoading(false)
    if (res.ok) {
      toast({ title: "Subscribed!", description: "Thanks for joining our newsletter." })
      form.reset()
    } else {
      toast({ title: "Subscription failed", description: "Please try again.", variant: "destructive" })
    }
  }

  return (
    <section aria-labelledby="newsletter" className="relative">
      <div className="absolute inset-0 -z-10">
        <Image src="/images/textures/brick.png" alt="" fill sizes="100vw" className="object-cover opacity-25" />
      </div>
      <div className="container px-4 md:px-6 py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2 md:items-center">
          <div className="space-y-2">
            <h2 id="newsletter" className="text-2xl md:text-3xl font-semibold tracking-tight">
              Get recipes and specials
            </h2>
            <p className="text-muted-foreground">Subscribe for seasonal drops, butcher tips, and exclusive offers.</p>
          </div>
          <form onSubmit={onSubmit} className="flex gap-2">
            <Input name="email" type="email" required placeholder="you@example.com" aria-label="Email address" />
            <Button type="submit" className="bg-rose-700 hover:bg-rose-800" disabled={loading}>
              {loading ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
