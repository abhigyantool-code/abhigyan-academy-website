'use client'

import { ArrowRight, Check, Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { SectionHeading } from '@/components/site/motion-primitives'
import { courseIncludes, courses, type Course } from '@/lib/site'
import { cn } from '@/lib/utils'

export const COURSE_EVENT = 'abhigyan:select-course'

function CourseDetail({ course }: { course: Course }) {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-pretty text-lg leading-relaxed text-ink-foreground/90">{course.summary}</p>

      <dl className="grid gap-5 border-y border-ink-border py-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Built for
          </dt>
          <dd className="leading-relaxed">{course.audience}</dd>
        </div>
        {course.duration ? (
          <div className="flex flex-col gap-1">
            <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
              Duration
            </dt>
            <dd className="leading-relaxed">{course.duration}</dd>
          </div>
        ) : null}
        <div className="flex flex-col gap-1 sm:col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Leads to
          </dt>
          <dd className="leading-relaxed">{course.leadsTo}</dd>
        </div>
      </dl>

      <ul className="grid gap-3 sm:grid-cols-2">
        {courseIncludes.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-sm text-ink-foreground/90">
            <Check aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={3} />
            {item}
          </li>
        ))}
      </ul>

      <a
        href="#enquire"
        onClick={() =>
          window.dispatchEvent(new CustomEvent(COURSE_EVENT, { detail: course.name }))
        }
        className="group inline-flex h-12 items-center justify-center gap-3 self-start rounded-sm bg-accent px-6 font-display text-base font-bold uppercase tracking-wider text-accent-foreground transition-transform duration-200 hover:-translate-y-0.5"
      >
        Enquire about this course
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      </a>
    </div>
  )
}

export function Courses() {
  const [activeId, setActiveId] = useState(courses[0].id)
  const active = courses.find((course) => course.id === activeId) ?? courses[0]

  return (
    <section id="courses" className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 md:py-32">
        <SectionHeading
          tone="dark"
          eyebrow="Courses"
          title="Choose your entry"
          description="Six programmes, one for every route into the Armed Forces. Select a course to see who it is for and where it leads."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <ul className="flex flex-col border-t border-ink-border lg:col-span-7">
            {courses.map((course) => {
              const isActive = course.id === activeId
              return (
                <li key={course.id} className="border-b border-ink-border">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`course-panel-${course.id}`}
                    onClick={() => setActiveId(course.id)}
                    onMouseEnter={() => {
                      if (window.matchMedia('(min-width: 1024px) and (hover: hover)').matches) {
                        setActiveId(course.id)
                      }
                    }}
                    className="group flex w-full items-center py-5 text-left sm:py-6"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-px shrink-0 bg-accent transition-[width] duration-300',
                        isActive ? 'w-6 sm:w-10' : 'w-0',
                      )}
                    />
                    <span
                      className={cn(
                        'flex-1 font-display text-3xl font-bold uppercase leading-none tracking-tight transition-[color,transform] duration-300 sm:text-4xl lg:text-5xl',
                        isActive
                          ? 'translate-x-3 text-accent sm:translate-x-4'
                          : 'text-ink-foreground/70 group-hover:text-ink-foreground',
                      )}
                    >
                      {course.name}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={cn(
                        'size-6 shrink-0 transition-transform duration-300 lg:hidden',
                        isActive ? 'rotate-45 text-accent' : 'text-ink-muted',
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        id={`course-panel-${course.id}`}
                        className="overflow-hidden lg:hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="pb-8">
                          <CourseDetail course={course} />
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 overflow-hidden rounded-sm border border-ink-border bg-primary p-8 xl:p-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  className="flex flex-col gap-6"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  aria-live="polite"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-3xl font-bold uppercase leading-none">
                      {active.name}
                    </h3>
                    <span className="rounded-sm bg-accent px-2.5 py-1 font-display text-sm font-bold uppercase tracking-wider text-accent-foreground">
                      {active.exam}
                    </span>
                  </div>
                  <CourseDetail course={active} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
