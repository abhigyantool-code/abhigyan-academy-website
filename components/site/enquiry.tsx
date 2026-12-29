'use client'

import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'

import { COURSE_EVENT } from '@/components/site/courses'
import { Reveal, SectionHeading } from '@/components/site/motion-primitives'
import { courses, site } from '@/lib/site'
import { cn } from '@/lib/utils'

const modes = ['Offline (Guwahati)', 'Online'] as const

const fieldClass =
  'h-12 w-full rounded-sm border border-input bg-background px-4 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export function Enquiry() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [course, setCourse] = useState(courses[0].name)
  const [mode, setMode] = useState<(typeof modes)[number]>(modes[0])
  const [error, setError] = useState('')

  useEffect(() => {
    const onSelect = (event: Event) => {
      const selected = (event as CustomEvent<string>).detail
      if (courses.some((item) => item.name === selected)) setCourse(selected)
    }
    window.addEventListener(COURSE_EVENT, onSelect)
    return () => window.removeEventListener(COURSE_EVENT, onSelect)
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim()
    const digits = phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')

    if (trimmedName.length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    setError('')

    const message = [
      'Hello Abhigyan Academy, I would like to book a free demo class.',
      `Name: ${trimmedName}`,
      `Phone: ${digits}`,
      `Course: ${course}`,
      `Mode: ${mode}`,
    ].join('\n')

    window.open(
      `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <section id="enquire" className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-32 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-10 lg:col-span-6">
          <SectionHeading
            tone="dark"
            eyebrow="Admissions open"
            title={
              <>
                Take the next step <span className="text-accent">toward the uniform</span>
              </>
            }
            description="Sit in on a class before you enrol. Experience the teaching, meet the mentors and decide for yourself."
          />

          <Reveal>
            <dl className="grid gap-px overflow-hidden rounded-sm border border-ink-border bg-ink-border sm:grid-cols-2">
              <div className="flex flex-col gap-2 bg-ink p-6">
                <dt className="font-display text-2xl font-bold uppercase leading-none">
                  Free demo classes
                </dt>
                <dd className="leading-relaxed text-ink-muted">
                  Attend free NDA and CDS demo classes and experience the teaching before
                  enrolling.
                </dd>
              </div>
              <div className="flex flex-col gap-2 bg-ink p-6">
                <dt className="font-display text-2xl font-bold uppercase leading-none">
                  Guidance seminars
                </dt>
                <dd className="leading-relaxed text-ink-muted">
                  Join physical training sessions and SSB orientation in Guwahati.
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="flex flex-col gap-4">
            <a
              href={site.phoneHref}
              className="flex items-center gap-4 font-display text-3xl font-bold tracking-tight transition-colors hover:text-accent sm:text-4xl"
            >
              <Phone aria-hidden="true" className="size-6 shrink-0 text-accent" />
              {site.phoneDisplay}
            </a>
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 leading-relaxed text-ink-muted transition-colors hover:text-ink-foreground"
            >
              <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
              {site.address}
            </a>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6" delay={0.1}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-6 rounded-sm bg-card p-6 text-card-foreground sm:p-10"
          >
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-3xl font-bold uppercase leading-none sm:text-4xl">
                Book your free demo
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                Fill in your details and we&apos;ll continue on WhatsApp.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="enquiry-name" className="text-sm font-semibold">
                Full name
              </label>
              <input
                id="enquiry-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={80}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className={fieldClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="enquiry-phone" className="text-sm font-semibold">
                Mobile number
              </label>
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={16}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="10-digit mobile number"
                className={fieldClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="enquiry-course" className="text-sm font-semibold">
                Course you are interested in
              </label>
              <select
                id="enquiry-course"
                name="course"
                value={course}
                onChange={(event) => setCourse(event.target.value)}
                className={fieldClass}
              >
                {courses.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="pb-2 text-sm font-semibold">Preferred mode</legend>
              <div className="grid grid-cols-2 gap-3">
                {modes.map((option) => (
                  <label
                    key={option}
                    className={cn(
                      'flex h-12 cursor-pointer items-center justify-center rounded-sm border px-3 text-center text-sm font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring',
                      mode === option
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-input bg-background hover:border-primary',
                    )}
                  >
                    <input
                      type="radio"
                      name="mode"
                      value={option}
                      checked={mode === option}
                      onChange={() => setMode(option)}
                      className="sr-only"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>

            <p role="alert" aria-live="polite" className="min-h-6 text-sm font-medium text-destructive">
              {error}
            </p>

            <button
              type="submit"
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-sm bg-accent px-7 font-display text-lg font-bold uppercase tracking-wider text-accent-foreground transition-transform duration-200 hover:-translate-y-0.5"
            >
              Send enquiry on WhatsApp
              <ArrowRight
                aria-hidden="true"
                className="size-5 transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
