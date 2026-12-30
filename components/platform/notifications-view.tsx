'use client'

import { IconBell, IconCheck, IconExternalLink } from '@tabler/icons-react'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { useState, type FormEvent } from 'react'

import { EXAM_NOTIFICATIONS } from '@/lib/courses'
import { db } from '@/lib/firebase'
import { cn } from '@/lib/utils'

function createSubId() {
  const rand = Math.random().toString(36).slice(2, 10)
  return `alert_${Date.now().toString(36)}_${rand}`
}

export function NotificationsView() {
  const [contactType, setContactType] = useState<'email' | 'whatsapp'>('whatsapp')
  const [contact, setContact] = useState('')
  const [selectedExams, setSelectedExams] = useState<string[]>(['nda', 'cds'])
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function toggleExam(slug: string) {
    setSelectedExams((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    )
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = contact.trim()

    if (selectedExams.length === 0) {
      setError('Select at least one exam cycle to receive alerts.')
      return
    }
    if (contactType === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }
    if (contactType === 'whatsapp') {
      const digits = trimmed.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
      if (!/^[6-9]\d{9}$/.test(digits)) {
        setError('Please enter a valid 10-digit WhatsApp number.')
        return
      }
    }

    setError('')
    setSubmitting(true)
    try {
      const ref = doc(db, 'alertSubscriptions', createSubId())
      await setDoc(ref, {
        contact: trimmed.slice(0, 254),
        contactType,
        exams: selectedExams.slice(0, 10),
        createdAt: serverTimestamp(),
      })
      setSubmitted(true)
      setContact('')
    } catch {
      setError('Could not save your alert subscription right now. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <div className="max-w-3xl">
        <p className="flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-maroon">
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          Exam &amp; Batch Alerts
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
          Upcoming <span className="text-maroon">notifications</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Track major defence and maritime recruitment cycles. Sign up below to get reminded when
          new notifications or Abhigyan Academy batches open.
        </p>
      </div>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {EXAM_NOTIFICATIONS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-sm border border-border bg-card p-6"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-[0.14em] text-maroon">
                    {item.force}
                  </span>
                  <span className="font-semibold text-primary">{item.status}</span>
                </div>
                <h2 className="font-display text-2xl font-bold uppercase leading-tight text-foreground">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
              </div>

              <div className="flex flex-col gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
                <p>
                  <strong className="text-foreground">Cycle:</strong> {item.cycle}
                </p>
                <p>
                  <strong className="text-foreground">Window:</strong> {item.expectedWindow}
                </p>
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-display text-sm font-bold uppercase tracking-wider text-primary hover:text-maroon"
                >
                  Official portal
                  <IconExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5 rounded-sm border border-border bg-ink p-6 text-ink-foreground sm:p-8 lg:col-span-5"
        >
          <div className="flex items-center gap-2 text-accent">
            <IconBell className="size-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-ink-foreground">
              Set up alerts
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-muted">
            Receive reminders for application start dates, exam windows, and Guwahati batch starts.
          </p>

          <fieldset className="flex flex-col gap-2">
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Alert channel
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {(['whatsapp', 'email'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setContactType(type)}
                  className={cn(
                    'h-11 rounded-sm border font-display text-sm font-bold uppercase tracking-wider transition-colors',
                    contactType === type
                      ? 'border-accent bg-accent text-accent-foreground'
                      : 'border-ink-border text-ink-foreground hover:border-accent',
                  )}
                >
                  {type === 'whatsapp' ? 'WhatsApp' : 'Email'}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-2">
            <label htmlFor="alert-contact" className="text-sm font-semibold">
              {contactType === 'whatsapp' ? 'WhatsApp number' : 'Email address'}
            </label>
            <input
              id="alert-contact"
              type={contactType === 'email' ? 'email' : 'tel'}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              maxLength={254}
              placeholder={contactType === 'whatsapp' ? '10-digit mobile number' : 'you@example.com'}
              className="h-12 w-full rounded-sm border border-ink-border bg-primary px-4 text-base text-ink-foreground placeholder:text-ink-muted/70"
            />
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Exams to track
            </legend>
            <div className="flex flex-wrap gap-2">
              {EXAM_NOTIFICATIONS.map((exam) => {
                const active = selectedExams.includes(exam.examSlug)
                return (
                  <button
                    key={exam.examSlug}
                    type="button"
                    onClick={() => toggleExam(exam.examSlug)}
                    className={cn(
                      'inline-flex h-9 items-center gap-1.5 rounded-sm border px-3 text-xs font-semibold uppercase tracking-wide transition-colors',
                      active
                        ? 'border-accent bg-accent text-accent-foreground'
                        : 'border-ink-border text-ink-muted hover:text-ink-foreground',
                    )}
                  >
                    {active ? <IconCheck className="size-3.5" strokeWidth={3} aria-hidden="true" /> : null}
                    {exam.examSlug.replace('-', ' ')}
                  </button>
                )
              })}
            </div>
          </fieldset>

          {error ? (
            <p role="alert" className="text-sm font-medium text-accent">
              {error}
            </p>
          ) : null}

          {submitted ? (
            <p className="flex items-center gap-2 rounded-sm border border-accent/40 bg-primary p-3 text-sm text-ink-foreground">
              <IconCheck className="size-4 shrink-0 text-accent" aria-hidden="true" />
              Alert preferences saved. We will notify you ahead of upcoming cycles.
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-12 w-full items-center justify-center rounded-sm bg-accent px-6 font-display text-base font-bold uppercase tracking-wider text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? 'Saving…' : 'Enable exam alerts'}
          </button>
        </form>
      </div>
    </div>
  )
}
