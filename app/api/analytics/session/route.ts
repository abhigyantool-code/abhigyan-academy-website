import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const sessionSchema = z.object({
  sessionId: z.string().trim().min(4).max(128).optional(),
  entryPage: z.string().trim().max(200).optional(),
  device: z.enum(['mobile', 'tablet', 'desktop']).optional(),
  durationSec: z.number().int().min(0).max(86400).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    sessionSchema.safeParse(body)
  } catch {
    // Keep beacon/analytics endpoint non-blocking
  }
  return NextResponse.json({ ok: true })
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    sessionSchema.safeParse(body)
  } catch {
    // Keep beacon/analytics endpoint non-blocking
  }
  return NextResponse.json({ ok: true })
}
