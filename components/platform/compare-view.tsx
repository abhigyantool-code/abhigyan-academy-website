'use client'

import { IconCheck, IconExternalLink, IconX } from '@tabler/icons-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'

import { DEFENCE_COURSES, type DefenceCourse } from '@/lib/courses'

const DEFAULT_SLUGS = ['nda', 'cds', 'afcat']

export function CompareView() {
  const searchParams = useSearchParams()
  const initial = useMemo(() => {
    const raw = (searchParams.get('courses') || '')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter((s) => DEFENCE_COURSES.some((c) => c.slug === s))
    if (raw.length >= 2) return raw.slice(0, 3)
    if (raw.length === 1) {
      const rest = DEFAULT_SLUGS.filter((s) => s !== raw[0])
      return [raw[0], rest[0], '']
    }
    return [...DEFAULT_SLUGS]
  }, [searchParams])

  const [slots, setSlots] = useState<string[]>([
    initial[0] ?? 'nda',
    initial[1] ?? 'cds',
    initial[2] ?? '',
  ])

  function updateSlot(index: number, value: string) {
    setSlots((prev) => prev.map((item, i) => (i === index ? value : item)))
  }

  const selected: DefenceCourse[] = slots
    .filter((s, idx) => Boolean(s) && slots.indexOf(s) === idx)
    .map((slug) => DEFENCE_COURSES.find((c) => c.slug === slug))
    .filter((c): c is DefenceCourse => Boolean(c))

  const rows: { label: string; render: (c: DefenceCourse) => React.ReactNode }[] = [
    { label: 'Service Force', render: (c) => c.force },
    { label: 'Age Range', render: (c) => <span className="tabular-nums">{c.ageLabel}</span> },
    { label: 'Min Qualification', render: (c) => c.minQualification },
    { label: 'Exam Type', render: (c) => c.examLabel },
    { label: 'Exam Body', render: (c) => c.examBody },
    { label: 'Pay Scale', render: (c) => <span className="tabular-nums">{c.salary}</span> },
    { label: 'Service Duration', render: (c) => c.serviceDuration },
    {
      label: 'Open to Women',
      render: (c) =>
        c.isWomenFriendly ? (
          <span className="inline-flex items-center gap-1 font-semibold text-primary">
            <IconCheck className="size-4" strokeWidth={2.5} aria-hidden="true" />
            Yes
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-muted-foreground">
            <IconX className="size-4" aria-hidden="true" />
            Male-only track
          </span>
        ),
    },
    {
      label: 'Selection Stages',
      render: (c) => (
        <ol className="flex flex-col gap-1 text-xs">
          {c.stages.map((stage, i) => (
            <li key={stage}>
              {i + 1}. {stage}
            </li>
          ))}
        </ol>
      ),
    },
    {
      label: 'Official Portal',
      render: (c) => (
        <a
          href={c.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-primary hover:text-maroon"
        >
          Visit portal
          <IconExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      ),
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <div className="max-w-3xl">
        <p className="flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-maroon">
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          Side-by-Side Comparison
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
          Compare defence <span className="text-maroon">entries</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Pick 2 or 3 entries below to compare age windows, qualification requirements, pay scale,
          and selection stages side by side.
        </p>
      </div>

      {/* Selector Row */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div key={index} className="flex flex-col gap-2">
            <label
              htmlFor={`compare-slot-${index}`}
              className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground"
            >
              Entry {index + 1} {index === 2 ? '(Optional)' : ''}
            </label>
            <select
              id={`compare-slot-${index}`}
              value={slots[index]}
              onChange={(e) => updateSlot(index, e.target.value)}
              className="h-12 w-full rounded-sm border border-input bg-card px-4 text-sm font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {index === 2 ? <option value="">— None —</option> : null}
              {DEFENCE_COURSES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} ({c.ageLabel})
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {selected.length < 2 ? (
        <div className="mt-10 rounded-sm border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          Select at least two different entries to view a side-by-side comparison.
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-sm border border-border bg-card">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-ink text-ink-foreground">
                <th className="w-48 p-4 font-display text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                  Criteria
                </th>
                {selected.map((course) => (
                  <th key={course.slug} className="p-4">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="font-display text-2xl font-bold uppercase tracking-tight text-ink-foreground hover:text-accent"
                    >
                      {course.name}
                    </Link>
                    <p className="mt-0.5 text-xs font-normal text-ink-muted">{course.fullName}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((row) => (
                <tr key={row.label} className="hover:bg-secondary/40">
                  <th className="p-4 align-top font-semibold text-muted-foreground">
                    {row.label}
                  </th>
                  {selected.map((course) => (
                    <td key={`${course.slug}-${row.label}`} className="p-4 align-top text-foreground">
                      {row.render(course)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-border bg-secondary p-6">
        <p className="text-sm text-muted-foreground">
          Not sure which of these matches your date of birth and stream?
        </p>
        <Link
          href="/check"
          className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-accent px-6 font-display text-base font-bold uppercase tracking-wider text-accent-foreground hover:opacity-90"
        >
          Check Eligibility
        </Link>
      </div>
    </div>
  )
}
