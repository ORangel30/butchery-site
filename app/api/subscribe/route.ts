import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const { email } = await request.json().catch(() => ({ email: "" }))
  const valid = typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!valid) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 })
  }
  // Simulate storing the email; in production, store in your DB or email provider.
  return NextResponse.json({ ok: true })
}
