import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

import { CONSULTANT_SYSTEM_INSTRUCTION, getGeminiClient } from '@/lib/gemini'

const FREE_LIMIT = Number(process.env.NEXT_PUBLIC_FREE_CHAT_LIMIT || 5)

const messageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().trim().min(1).max(1500),
})

const chatRequestSchema = z.object({
  messages: z.array(messageSchema).min(1).max(20),
})

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  const parsed = chatRequestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please send a valid message (1 to 1,500 characters).' },
      { status: 400 },
    )
  }

  const userMessages = parsed.data.messages.filter((m) => m.role === 'user')
  if (userMessages.length > FREE_LIMIT) {
    return NextResponse.json(
      {
        error: 'Free message limit reached. Upgrade to Abhigyan Pro for unlimited counselling.',
        limitReached: true,
      },
      { status: 429 },
    )
  }

  const ai = getGeminiClient()
  if (!ai) {
    return NextResponse.json(
      {
        error:
          'The AI consultant is currently unavailable because GEMINI_API_KEY is not configured in Settings > Secrets.',
      },
      { status: 503 },
    )
  }

  const conversationInput = parsed.data.messages.map((msg) => ({
    type: msg.role === 'user' ? ('user_input' as const) : ('model_output' as const),
    content: [{ type: 'text' as const, text: msg.content }],
  }))

  const encoder = new TextEncoder()

  try {
    const stream = await ai.interactions.create({
      model: 'gemini-helium',
      input: conversationInput,
      system_instruction: CONSULTANT_SYSTEM_INSTRUCTION,
      stream: true,
      store: false,
    })

    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.event_type === 'step.delta' &&
              event.delta.type === 'text' &&
              event.delta.text
            ) {
              controller.enqueue(encoder.encode(event.delta.text))
            }
          }
          controller.close()
        } catch (streamError) {
          console.error('Gemini stream error:', streamError)
          controller.error(streamError)
        }
      },
    })

    return new Response(readable, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
      },
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('Gemini API error:', message)
    if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
      return NextResponse.json(
        { error: 'Please verify your Gemini API key in Settings > Secrets.' },
        { status: 502 },
      )
    }
    if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
      return NextResponse.json(
        { error: 'AI consultant quota reached. Please try again shortly.' },
        { status: 429 },
      )
    }
    return NextResponse.json(
      { error: 'Unable to reach the AI consultant right now. Please try again.' },
      { status: 502 },
    )
  }
}
