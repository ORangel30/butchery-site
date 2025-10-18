"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, ShoppingCart } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden bg-transparent" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[85vw] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle>San Diego Butcher Supply</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 grid gap-3">
                <Link href="/#shop" onClick={() => setOpen(false)} className="text-lg font-medium">
                  Shop
                </Link>
                <Link href="/#subscriptions" onClick={() => setOpen(false)} className="text-lg font-medium">
                  Boxes & Subscriptions
                </Link>
                <Link href="/#build-a-box" onClick={() => setOpen(false)} className="text-lg font-medium">
                  Build a Box
                </Link>
                <Link href="/#about" onClick={() => setOpen(false)} className="text-lg font-medium">
                  About Us
                </Link>
                <Link href="/faq" onClick={() => setOpen(false)} className="text-lg font-medium">
                  FAQ
                </Link>
                <Link href="/delivery" onClick={() => setOpen(false)} className="text-lg font-medium">
                  Delivery Policy
                </Link>
                <Link href="/blog" onClick={() => setOpen(false)} className="text-lg font-medium">
                  Blog
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/logo-sdbs.png"
              alt="Butcher Supply logo"
              width={120}
              height={120}
              className="h-8 w-auto object-contain"
              priority
            />
            <span className="font-semibold hidden sm:inline">San Diego Butcher Supply</span>
          </Link>
          <div className="hidden lg:flex items-center gap-6 ml-8">
            <Link href="/#shop" className="text-sm hover:text-rose-700 transition-colors">
              Shop
            </Link>
            <Link href="/#subscriptions" className="text-sm hover:text-rose-700 transition-colors">
              Boxes
            </Link>
            <Link href="/#build-a-box" className="text-sm hover:text-rose-700 transition-colors">
              Build a Box
            </Link>
            <Link href="/#about" className="text-sm hover:text-rose-700 transition-colors">
              About
            </Link>
            <Link href="/faq" className="text-sm hover:text-rose-700 transition-colors">
              FAQ
            </Link>
            <Link href="/delivery" className="text-sm hover:text-rose-700 transition-colors">
              Delivery
            </Link>
            <Link href="/blog" className="text-sm hover:text-rose-700 transition-colors">
              Blog
            </Link>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <Input placeholder="Search cuts" className="w-44" aria-label="Search" />
          <Button variant="ghost" size="icon" aria-label="Cart">
            <ShoppingCart className="h-5 w-5" />
          </Button>
          <Button className="bg-rose-700 hover:bg-rose-800">Shop Now</Button>
        </div>
        <div className="md:hidden">
          <Button variant="ghost" size="icon" aria-label="Cart">
            <ShoppingCart className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
