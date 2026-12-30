'use client'

import {
  IconArrowRight,
  IconCheck,
  IconScale,
  IconShieldCheck,
  IconX,
} from '@tabler/icons-react'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'

import { useAuth } from '@/components/auth-provider'
import {
  QUALIFICATION_OPTIONS,
  type EligibilityEvaluation,
  type GenderFilter,
  type QualificationKey,
} from '@/lib/courses'
import { db } from '@/lib/firebase'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

type ForcePreference = 'all' | 'army' | 'navy' | 'airforce' | 'coastguard' | 'merchant'

const FORCE_OPTIONS: { value: ForcePreference; label: string }[] = [
  { value: 'all', label: 'All Forces' },
  { value: 'army', label: 'Indian Army' },
  { value: 'navy', label: 'Indian Navy' },
  { value: 'airforce', label: 'Indian Air Force' },
  { value: 'coastguard', label: 'Coast Guard / Technical' },
  { value: 'merchant', label: 'Merchant Navy' },
]

const GENDER_OPTIONS: { value: GenderFilter; label: string }[] = [
  { value: 'all', label: 'All Entries' },
  { value: 'men', label: 'Men' },
  { value: 'women', label: 'Women' },
]

const fieldClass =
  'h-12 w-full rounded-sm border border-input bg-background px-4 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

function createLeadId() {
  const rand = Math.random().toString(36).slice(2, 10)
  return `lead_${Date.now().toString(36)}_${rand}`
}

export function EligibilityChecker() {
  const { user, profile, saveEligibilityProfile } = useAuth()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [qualification, setQualification] = useState<QualificationKey>('12th')
  const [gender, setGender] = useState<GenderFilter>('all')
  const [preferredForce, setPreferredForce] = useState<ForcePreference>('all')

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [leadSaved, setLeadSaved] = useState(false)
  const [result, setResult] = useState<{
    age: number
    eligible: EligibilityEvaluation[]
    ineligible: EligibilityEvaluation[]
    submittedName: string
  } | null>(null)

  useEffect(() => {
    if (!profile) return
    if (profile.fullName && !fullName) setFullName(profile.fullName)
    if (profile.email && !email) setEmail(profile.email)
    if (profile.dateOfBirth && !dateOfBirth) setDateOfBirth(profile.dateOfBirth)
    if (profile.qualification) {
      setQualification(profile.qualification as QualificationKey)
    }
    if (profile.gender) setGender(profile.gender as GenderFilter)
    if (profile.preferredForce) {
      setPreferredForce(profile.preferredForce as ForcePreference)
    }
    // Only hydrate once when profile loads
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = fullName.trim()
    const trimmedEmail = email.trim().toLowerCase()
    const digits = phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')

    if (trimmedName.length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError('Please enter a valid 10-digit Indian mobile number.')
      return
    }
    if (!dateOfBirth) {
      setError('Please select your date of birth.')
      return
    }

    setError('')
    setSubmitting(true)
    setLeadSaved(false)

    try {
      const response = await fetch('/api/eligibility/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: trimmedName,
          email: trimmedEmail,
          phone: digits,
          dateOfBirth,
          qualification,
          gender,
          preferredForce,
        }),
      })

      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        setError(data.error || 'Could not evaluate eligibility right now. Please try again.')
        return
      }

      const eligibleList = (data.eligible || []) as EligibilityEvaluation[]
      const ineligibleList = (data.ineligible || []) as EligibilityEvaluation[]
      const eligibleSlugs = eligibleList.map((item) => item.course.slug).slice(0, 20)

      setResult({
        age: data.age,
        eligible: eligibleList,
        ineligible: ineligibleList,
        submittedName: trimmedName,
      })

      // Persist lead in create-only Firestore collection (PII never readable by clients)
      try {
        const leadRef = doc(db, 'eligibilityLeads', createLeadId())
        await setDoc(leadRef, {
          fullName: trimmedName.slice(0, 120),
          email: trimmedEmail.slice(0, 254),
          phone: digits,
          dateOfBirth: dateOfBirth.slice(0, 10),
          qualification,
          gender,
          preferredForce,
          eligibleSlugs,
          createdAt: serverTimestamp(),
        })
        setLeadSaved(true)
      } catch (leadErr) {
        console.warn('Lead intake could not be persisted:', leadErr)
      }

      // If signed in with a verified Google account, also update their personal profile
      if (user && user.emailVerified) {
        try {
          await saveEligibilityProfile({
            dateOfBirth,
            qualification,
            gender,
            preferredForce,
            lastEligibleSlugs: eligibleSlugs,
          })
        } catch {
          // Handled inside saveEligibilityProfile
        }
      }
    } catch {
      setError('Network error while checking eligibility. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const eligibleNames = result
    ? result.eligible.map((item) => item.course.name).join(', ') || 'Guidance needed'
    : ''

  const whatsappHref = result
    ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
        [
          'Hello Abhigyan Academy, I just checked my defence eligibility on the website.',
          `Name: ${result.submittedName}`,
          `Phone: ${phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')}`,
          `Email: ${email.trim()}`,
          `Age: ${result.age} yrs`,
          `Qualification: ${qualification}`,
          `Eligible Entries: ${eligibleNames}`,
        ].join('\n'),
      )}`
    : '#'

  const compareHref =
    result && result.eligible.length >= 2
      ? `/compare?courses=${encodeURIComponent(
          result.eligible
            .slice(0, 3)
            .map((e) => e.course.slug)
            .join(','),
        )}`
      : '/compare'

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <div className="max-w-3xl">
        <p className="flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-maroon">
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          Free Eligibility Report
        </p>
        <h1 className="mt-3 text-balance font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
          Check your defence <span className="text-maroon">eligibility</span>
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Enter your contact details and background to instantly see which entries across NDA, CDS,
          AFCAT, SSB GD, SSB BD, Agniveer, and Merchant Navy match your profile.
        </p>
      </div>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Form Column */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-6 rounded-sm border border-border bg-card p-6 sm:p-8 lg:col-span-5"
        >
          <div className="flex flex-col gap-1 border-b border-border pb-4">
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight">
              Your Details
            </h2>
            <p className="text-sm text-muted-foreground">
              Required to unlock your instant report and free counselling follow-up.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="check-name" className="text-sm font-semibold">
              Full name <span className="text-maroon">*</span>
            </label>
            <input
              id="check-name"
              type="text"
              autoComplete="name"
              required
              maxLength={120}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Rohan Das"
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="check-email" className="text-sm font-semibold">
              Email address <span className="text-maroon">*</span>
            </label>
            <input
              id="check-email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="check-phone" className="text-sm font-semibold">
              Mobile number <span className="text-maroon">*</span>
            </label>
            <input
              id="check-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              maxLength={16}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit mobile number"
              className={fieldClass}
            />
          </div>

          <div className="border-t border-border pt-4">
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-foreground">
              Eligibility Profile
            </h3>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="check-dob" className="text-sm font-semibold">
              Date of birth <span className="text-maroon">*</span>
            </label>
            <input
              id="check-dob"
              type="date"
              required
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="check-qualification" className="text-sm font-semibold">
              Highest qualification
            </label>
            <select
              id="check-qualification"
              value={qualification}
              onChange={(e) => setQualification(e.target.value as QualificationKey)}
              className={fieldClass}
            >
              {QUALIFICATION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className="text-sm font-semibold">Gender</legend>
            <div className="grid grid-cols-3 gap-2">
              {GENDER_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setGender(opt.value)}
                  className={cn(
                    'flex h-11 items-center justify-center rounded-sm border px-2 text-sm font-semibold transition-colors whitespace-nowrap',
                    gender === opt.value
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-input bg-background text-foreground hover:border-primary',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-2">
            <label htmlFor="check-force" className="text-sm font-semibold">
              Preferred force
            </label>
            <select
              id="check-force"
              value={preferredForce}
              onChange={(e) => setPreferredForce(e.target.value as ForcePreference)}
              className={fieldClass}
            >
              {FORCE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {error ? (
            <p
              role="alert"
              className="rounded-sm border border-maroon/40 bg-maroon/10 px-4 py-3 text-sm font-medium text-maroon"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-sm bg-accent px-6 font-display text-lg font-bold uppercase tracking-wider text-accent-foreground transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-60"
          >
            {submitting ? 'Checking eligibility…' : 'View my eligible entries'}
            <IconArrowRight className="size-5" aria-hidden="true" />
          </button>

          <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <IconShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            Your contact details are kept private for Abhigyan Academy counselling only and are
            never shared publicly.
          </p>
        </form>

        {/* Results Column */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {!result ? (
            <div className="flex flex-col gap-6 rounded-sm border border-border bg-secondary/60 p-8 sm:p-10">
              <h2 className="font-display text-3xl font-bold uppercase leading-none tracking-tight">
                What your report includes
              </h2>
              <ul className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <IconCheck className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>Instant matching against all 7 defence and maritime entry routes.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <IconCheck className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>
                    Exact reasons for entries you do not yet qualify for (age window, stream, or
                    service branch).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <IconCheck className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>
                    Side-by-side comparison links and optional counselling follow-up with Guwahati
                    mentors.
                  </span>
                </li>
              </ul>

              <div className="border-t border-border pt-6">
                <p className="text-sm text-muted-foreground">
                  Want to browse all entries before checking?{' '}
                  <Link
                    href="/courses"
                    className="font-semibold text-primary underline underline-offset-4 hover:text-maroon"
                  >
                    Open course directory
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-6" aria-live="polite">
              {/* Summary Header */}
              <div className="rounded-sm bg-ink p-6 text-ink-foreground sm:p-8">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Report for {result.submittedName}
                </p>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="font-display text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-5xl">
                    <span className="tabular-nums">{result.eligible.length}</span>{' '}
                    {result.eligible.length === 1 ? 'entry matches' : 'entries match'}
                  </h2>
                  <span className="text-sm tabular-nums text-ink-muted">
                    Calculated age: {result.age.toFixed(1)} yrs
                  </span>
                </div>
                {leadSaved ? (
                  <p className="mt-3 text-sm text-ink-muted">
                    Your enquiry has been recorded. Our Guwahati counselling desk can guide you on
                    batch timings and next official notifications.
                  </p>
                ) : null}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-accent px-5 font-display text-base font-bold uppercase tracking-wider text-accent-foreground transition-opacity hover:opacity-90"
                  >
                    Discuss on WhatsApp
                    <IconArrowRight className="size-4" aria-hidden="true" />
                  </a>
                  <Link
                    href={compareHref}
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-ink-foreground/35 px-5 font-display text-base font-bold uppercase tracking-wider text-ink-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <IconScale className="size-4" aria-hidden="true" />
                    Compare matches
                  </Link>
                </div>
              </div>

              {/* Eligible List */}
              <div className="flex flex-col gap-4">
                <h3 className="flex items-center gap-2 font-display text-2xl font-bold uppercase tracking-tight text-primary">
                  <IconCheck className="size-5" strokeWidth={2.5} aria-hidden="true" />
                  Eligible Entries ({result.eligible.length})
                </h3>

                {result.eligible.length === 0 ? (
                  <div className="rounded-sm border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
                    No entries matched all selected filters. Try selecting &ldquo;All Forces&rdquo;
                    or reviewing your qualification, or connect with our counsellors on WhatsApp to
                    plan your next attempt window.
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {result.eligible.map(({ course }) => (
                      <Link
                        key={course.slug}
                        href={`/courses/${course.slug}`}
                        className="group flex flex-col justify-between gap-4 rounded-sm border border-border bg-card p-5 transition-colors hover:border-primary"
                      >
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                            <span>{course.force}</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-primary">
                              <IconCheck className="size-3.5" strokeWidth={3} aria-hidden="true" />
                              Eligible
                            </span>
                          </div>
                          <h4 className="font-display text-2xl font-bold uppercase leading-none text-foreground">
                            {course.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">{course.fullName}</p>
                        </div>

                        <div className="flex items-center justify-between border-t border-border pt-3 text-xs tabular-nums text-muted-foreground">
                          <span>
                            {course.ageLabel} · {course.minQualification}
                          </span>
                          <span className="font-semibold text-primary group-hover:text-maroon">
                            Details →
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Not Eligible List */}
              {result.ineligible.length > 0 ? (
                <div className="flex flex-col gap-4 pt-2">
                  <h3 className="flex items-center gap-2 font-display text-2xl font-bold uppercase tracking-tight text-maroon">
                    <IconX className="size-5" strokeWidth={2.5} aria-hidden="true" />
                    Not Eligible Right Now ({result.ineligible.length})
                  </h3>

                  <ul className="flex flex-col divide-y divide-border rounded-sm border border-border bg-card">
                    {result.ineligible.map(({ course, reasons }) => (
                      <li key={course.slug} className="flex flex-col gap-1.5 p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Link
                            href={`/courses/${course.slug}`}
                            className="font-display text-xl font-bold uppercase text-foreground hover:text-maroon"
                          >
                            {course.name}
                          </Link>
                          <span className="text-xs tabular-nums text-muted-foreground">
                            {course.ageLabel} · {course.minQualification}
                          </span>
                        </div>
                        <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
                          {reasons.map((reason) => (
                            <li key={reason} className="flex items-start gap-2">
                              <IconX
                                className="mt-1 size-3.5 shrink-0 text-maroon"
                                aria-hidden="true"
                              />
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {!user ? (
                <p className="rounded-sm border border-border bg-secondary/70 p-4 text-sm text-muted-foreground">
                  Want to bookmark these entries and track your written and SSB milestones across
                  devices?{' '}
                  <Link
                    href="/login?next=/dashboard"
                    className="font-semibold text-primary underline underline-offset-4 hover:text-maroon"
                  >
                    Sign in with Google
                  </Link>
                  .
                </p>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
