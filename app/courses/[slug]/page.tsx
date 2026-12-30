import {
  IconArrowLeft,
  IconCheck,
  IconExternalLink,
  IconGenderFemale,
} from '@tabler/icons-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CourseActions } from '@/components/platform/course-actions'
import { FeatureShell } from '@/components/platform/feature-shell'
import { DEFENCE_COURSES, getCourseBySlug } from '@/lib/courses'

export function generateStaticParams() {
  return DEFENCE_COURSES.map((c) => ({ slug: c.slug }))
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const course = getCourseBySlug(slug)
  if (!course) {
    notFound()
  }

  return (
    <FeatureShell>
      <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <IconArrowLeft className="size-4" aria-hidden="true" />
          Back to all entries
        </Link>

        <header className="mt-6 rounded-sm bg-ink p-6 text-ink-foreground sm:p-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <span className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              {course.force}
            </span>
            <span className="text-ink-muted" aria-hidden="true">
              ·
            </span>
            <span className="text-ink-muted">{course.examLabel}</span>
            {course.isWomenFriendly ? (
              <>
                <span className="text-ink-muted" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-ink-foreground">
                  <IconGenderFemale className="size-3.5 text-accent" aria-hidden="true" />
                  Open to women
                </span>
              </>
            ) : null}
          </div>

          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-5xl">
            {course.name}
          </h1>
          <p className="mt-1 text-base text-ink-muted">{course.fullName}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-foreground/90">
            {course.description}
          </p>

          <div className="mt-6">
            <CourseActions course={course} />
          </div>
        </header>

        {/* Core Eligibility Facts */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-sm border border-border bg-card p-4">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Age Range
            </p>
            <p className="mt-1 text-base font-bold tabular-nums text-foreground">
              {course.ageLabel}
            </p>
          </div>
          <div className="rounded-sm border border-border bg-card p-4">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Qualification
            </p>
            <p className="mt-1 text-base font-bold text-foreground">{course.minQualification}</p>
          </div>
          <div className="rounded-sm border border-border bg-card p-4">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Exam Body
            </p>
            <p className="mt-1 text-base font-bold text-foreground">{course.examBody}</p>
          </div>
          <div className="rounded-sm border border-border bg-card p-4">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Service Duration
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">{course.serviceDuration}</p>
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <section className="rounded-sm border border-border bg-card p-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight">
              What Abhigyan Academy covers
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {course.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm leading-relaxed">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <IconCheck className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-border pt-5">
              <h3 className="font-display text-lg font-bold uppercase tracking-tight">
                Pay &amp; Allowances
              </h3>
              <p className="mt-1 text-sm font-medium tabular-nums text-muted-foreground">
                {course.salary}
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-sm border border-border bg-card p-6">
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight">
                Selection stages
              </h2>
              <ol className="mt-4 flex flex-col gap-3">
                {course.stages.map((stage, i) => (
                  <li key={stage} className="flex items-center gap-3 text-sm">
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-xs font-bold text-foreground">
                      {i + 1}
                    </span>
                    <span>{stage}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-sm border border-border bg-card p-6">
              <h2 className="font-display text-xl font-bold uppercase tracking-tight">
                Quick facts
              </h2>
              <dl className="mt-4 flex flex-col gap-3 text-sm">
                {course.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="flex justify-between gap-4 border-b border-border pb-2 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-muted-foreground">{h.label}</dt>
                    <dd className="text-right font-semibold text-foreground">{h.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={course.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-bold uppercase tracking-wider text-primary hover:text-maroon"
              >
                Verify on official portal
                <IconExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </div>
    </FeatureShell>
  )
}
