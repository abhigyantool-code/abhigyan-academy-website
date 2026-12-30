'use client'

import { IconArrowRight, IconGenderFemale } from '@tabler/icons-react'
import Link from 'next/link'

import type { DefenceCourse } from '@/lib/courses'

export function CourseCard({ course }: { course: DefenceCourse }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex h-full flex-col justify-between gap-4 rounded-sm border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary"
    >
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold uppercase tracking-[0.14em] text-maroon">
            {course.force}
          </span>
          {course.isWomenFriendly ? (
            <span className="inline-flex items-center gap-1 font-medium text-primary">
              <IconGenderFemale className="size-3.5" aria-hidden="true" />
              Women eligible
            </span>
          ) : null}
        </div>

        <h3 className="font-display text-2xl font-bold uppercase leading-none tracking-tight text-foreground">
          {course.name}
        </h3>
        <p className="text-xs font-medium text-muted-foreground">{course.fullName}</p>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {course.description}
        </p>
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs tabular-nums text-foreground/85">
          <span className="font-semibold">{course.ageLabel}</span>
          <span className="text-muted-foreground" aria-hidden="true">
            ·
          </span>
          <span>{course.minQualification}</span>
          <span className="text-muted-foreground" aria-hidden="true">
            ·
          </span>
          <span className="text-muted-foreground">{course.examLabel}</span>
        </div>

        <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold uppercase tracking-wider text-primary transition-colors group-hover:text-maroon">
          View entry details
          <IconArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  )
}
