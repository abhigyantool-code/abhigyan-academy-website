import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

import { evaluateEligibility } from '@/lib/courses'

const checkSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z
    .string()
    .transform((v) => v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''))
    .refine((v) => /^[6-9]\d{9}$/.test(v), {
      message: 'Enter a valid 10-digit Indian mobile number.',
    }),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  qualification: z.enum([
    '10th',
    '12th',
    '12th_pcm',
    'graduate',
    'btech',
    'bsc_nursing',
    'diploma',
  ]),
  gender: z.enum(['all', 'men', 'women']),
  preferredForce: z.enum(['all', 'army', 'navy', 'airforce', 'coastguard', 'merchant']),
})

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  const parsed = checkSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Please check your input details.' },
      { status: 400 },
    )
  }

  const result = evaluateEligibility({
    dateOfBirth: parsed.data.dateOfBirth,
    qualification: parsed.data.qualification,
    gender: parsed.data.gender,
    preferredForce: parsed.data.preferredForce,
  })

  if (result.age < 10 || result.age > 65) {
    return NextResponse.json(
      { error: 'Please enter a valid date of birth.' },
      { status: 400 },
    )
  }

  return NextResponse.json({
    ok: true,
    age: Number(result.age.toFixed(1)),
    eligible: result.eligible,
    ineligible: result.ineligible,
  })
}
