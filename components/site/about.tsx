import { Check } from 'lucide-react'
import Image from 'next/image'

import { Reveal, SectionHeading } from '@/components/site/motion-primitives'
import { exams, regions } from '@/lib/site'

export function ExamMarquee() {
  const items = [...exams, ...exams]
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-foreground/15 bg-accent py-4 text-accent-foreground"
    >
      <div className="flex w-max animate-marquee [--marquee-duration:32s]">
        {[0, 1].map((group) => (
          <ul key={group} className="flex shrink-0 items-center">
            {items.map((exam, index) => (
              <li
                key={`${group}-${index}`}
                className="flex items-center gap-8 pr-8 font-display text-2xl font-bold uppercase tracking-wider sm:text-3xl"
              >
                {exam}
                <span className="size-2 rotate-45 bg-maroon" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

const promises = [
  'Ex-army mentors and subject experts',
  'Offline and online batches',
  'Hostel and PG support for outstation students',
  'Weekly mock tests and up-to-date study material',
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-6">
          <SectionHeading
            eyebrow={'Since 1993'}
            title={
              <>
                We build <span className="text-maroon">future officers</span>
              </>
            }
          />
          <Reveal className="flex flex-col gap-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Abhigyan Academy blends academic excellence with real defence expertise. Our
              faculty of defence veterans and subject experts has made us the most
              result-oriented defence coaching institute in Assam.
            </p>
            <p>
              Aspirants travel to us from across the Northeast because preparation here does not
              stop at the classroom door, and it does not stop until you are selected.
            </p>
          </Reveal>

          <Reveal>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {promises.map((promise) => (
                <li key={promise} className="flex items-start gap-3 leading-relaxed">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                  </span>
                  {promise}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="flex flex-col gap-3 border-t border-border pt-6">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Trusted by aspirants across
            </p>
            <ul className="flex flex-wrap gap-2">
              {regions.map((region) => (
                <li
                  key={region}
                  className="rounded-sm border border-border bg-card px-3 py-1.5 text-sm font-medium"
                >
                  {region}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6" delay={0.1}>
          <figure className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-muted">
              <Image
                src="/images/cadets-group.jpg"
                alt="Cadets in uniform seated with Abhigyan Academy faculty after a session"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-6 border-b border-border pb-4">
              <span className="font-display text-6xl font-extrabold leading-none text-primary sm:text-7xl">
                30+
              </span>
              <span className="max-w-56 text-right text-sm leading-relaxed text-muted-foreground">
                years preparing the Northeast&apos;s young people for a life in uniform
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
