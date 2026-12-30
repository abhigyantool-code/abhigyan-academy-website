import { IconArrowRight, IconExternalLink } from '@tabler/icons-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { FeatureShell } from '@/components/platform/feature-shell'
import { STUDY_RESOURCES } from '@/lib/courses'

export const metadata: Metadata = {
  title: 'Study Resources & PYQs | Abhigyan Academy',
  description:
    'Previous year papers, standard defence exam books, SSB workbooks, and physical training guides.',
}

export default function ResourcesPage() {
  return (
    <FeatureShell>
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-maroon">
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            Preparation Library
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
            Study <span className="text-maroon">resources</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Curated previous year question archives, standard books, SSB psychology practice sets,
            and physical readiness plans recommended by Abhigyan Academy faculty.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STUDY_RESOURCES.map((item) => {
            const isExternal = item.url.startsWith('http')
            return (
              <article
                key={item.title}
                className="flex flex-col justify-between gap-5 rounded-sm border border-border bg-card p-6"
              >
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon">
                    {item.category} · {item.exam}
                  </p>
                  <h2 className="font-display text-2xl font-bold uppercase leading-tight text-foreground">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                </div>

                {isExternal ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-display text-sm font-bold uppercase tracking-wider text-primary hover:text-maroon"
                  >
                    Open resource
                    <IconExternalLink className="size-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={item.url}
                    className="inline-flex items-center gap-1.5 font-display text-sm font-bold uppercase tracking-wider text-primary hover:text-maroon"
                  >
                    View guide
                    <IconArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </FeatureShell>
  )
}
