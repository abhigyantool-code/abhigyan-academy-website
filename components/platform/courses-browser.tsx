'use client'

import { IconGenderFemale } from '@tabler/icons-react'
import { useQuery } from '@tanstack/react-query'
import { useRouter, useSearchParams } from 'next/navigation'

import { CourseCard } from '@/components/platform/course-card'
import { DEFENCE_COURSES, type DefenceCourse } from '@/lib/courses'
import { cn } from '@/lib/utils'

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'nda', label: 'NDA' },
  { key: 'cds', label: 'CDS' },
  { key: 'afcat', label: 'AFCAT' },
  { key: 'ssb-gd', label: 'SSB GD' },
  { key: 'ssb-bd', label: 'SSB BD' },
  { key: 'agniveer', label: 'Agniveer' },
  { key: 'merchant-navy', label: 'Merchant Navy' },
  { key: 'women', label: "Women's entries" },
]

export function CoursesBrowser() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const activeFilter = (searchParams.get('filter') || 'all').toLowerCase()

  const { data } = useQuery<{ courses: DefenceCourse[] }>({
    queryKey: ['courses', activeFilter],
    queryFn: async () => {
      const res = await fetch(`/api/courses?filter=${encodeURIComponent(activeFilter)}`)
      if (!res.ok) throw new Error('Failed to load courses')
      return res.json()
    },
    placeholderData: { courses: DEFENCE_COURSES },
  })

  const list = data?.courses ?? DEFENCE_COURSES
  const womenList = DEFENCE_COURSES.filter((c) => c.isWomenFriendly)

  function selectFilter(key: string) {
    if (key === 'all') {
      router.replace('/courses', { scroll: false })
    } else {
      router.replace(`/courses?filter=${encodeURIComponent(key)}`, { scroll: false })
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <div className="max-w-3xl">
        <p className="flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-maroon">
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          Course Directory
        </p>
        <h1 className="mt-3 text-balance font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
          Browse defence <span className="text-maroon">entries</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Filter across tri-service officer entries, Agniveer rally tracks, and Merchant Navy
          sponsorship pathways.
        </p>
      </div>

      {/* Interactive Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter defence courses"
        className="mt-8 flex flex-wrap items-center gap-2"
      >
        {FILTERS.map((f) => {
          const active = activeFilter === f.key
          const isWomen = f.key === 'women'
          return (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectFilter(f.key)}
              className={cn(
                'inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border px-4 font-display text-sm font-semibold uppercase tracking-wider transition-colors',
                active
                  ? isWomen
                    ? 'border-maroon bg-maroon text-maroon-foreground'
                    : 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground/80 hover:border-primary hover:text-foreground',
              )}
            >
              {isWomen ? <IconGenderFemale className="size-4" aria-hidden="true" /> : null}
              {f.label}
            </button>
          )
        })}
      </div>

      {list.length === 0 ? (
        <div className="mt-10 rounded-sm border border-border bg-card p-10 text-center">
          <p className="text-muted-foreground">No courses match that filter.</p>
          <button
            type="button"
            onClick={() => selectFilter('all')}
            className="mt-4 font-display text-sm font-bold uppercase tracking-wider text-primary underline underline-offset-4 hover:text-maroon"
          >
            Show all entries
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      )}

      {activeFilter === 'all' ? (
        <section className="mt-16 rounded-sm border border-border bg-secondary p-6 sm:p-8">
          <div className="flex items-center gap-2 text-maroon">
            <IconGenderFemale className="size-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-foreground sm:text-3xl">
              Women&apos;s Defence Entries
            </h2>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Female candidates are eligible for officer commissions and Agniveer tracks below.
            Always confirm exact vacancy rules on the official recruitment portal.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {womenList.map((course) => (
              <CourseCard key={`women-${course.slug}`} course={course} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
