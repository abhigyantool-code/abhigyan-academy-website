import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const eventSchema = z.object({
  sessionId: z.string().trim().max(128).optional(),
  eventName: z.string().trim().min(1).max(80),
  path: z.string().trim().max(200).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    eventSchema.safeParse(body)
  } catch {
    // Non-blocking analytics endpoint
  }
  return NextResponse.json({ ok: true })
}
