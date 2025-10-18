"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

export function EmailCaptureDialog() {
  const [open, setOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const dismissed = localStorage.getItem("hb_newsletter_dismissed") === "1"
    if (!dismissed) {
      const t = setTimeout(() => setOpen(true), 8000)
      return () => clearTimeout(t)
    }
  }, [])

  async function onSubmit(formData: FormData) {
    const email = String(formData.get("email") || "")
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })
    if (res.ok) {
      toast({ title: "Subscribed!", description: "Thanks for joining our newsletter." })
      localStorage.setItem("hb_newsletter_dismissed", "1")
      setOpen(false)
    } else {
      const { error } = await res.json().catch(() => ({ error: "Something went wrong" }))
      toast({ title: "Subscription failed", description: error, variant: "destructive" })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent aria-describedby="newsletter-desc">
        <DialogHeader>
          <DialogTitle>Get 10% off your first order</DialogTitle>
          <DialogDescription id="newsletter-desc">
            Join our newsletter for promotions, recipes, and farm updates.
          </DialogDescription>
        </DialogHeader>
        <form action={onSubmit} className="flex gap-2">
          <Input type="email" name="email" placeholder="you@example.com" aria-label="Email address" required />
          <Button type="submit" className="bg-rose-700 hover:bg-rose-800">Subscribe</Button>
        </form>
        <p className="text-xs text-muted-foreground">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </DialogContent>
    </Dialog>
  )
}
