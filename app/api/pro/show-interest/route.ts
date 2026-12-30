import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const interestSchema = z.object({
  contact: z.string().trim().min(5).max(254),
  note: z.string().trim().max(300).optional(),
})

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  const parsed = interestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please provide a valid email address or 10-digit WhatsApp number.' },
      { status: 400 },
    )
  }

  return NextResponse.json({ ok: true, message: 'Interest recorded for Abhigyan Pro.' })
}
