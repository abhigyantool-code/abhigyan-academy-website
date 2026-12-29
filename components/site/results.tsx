import { Trophy } from 'lucide-react'
import Image from 'next/image'

import { Reveal, SectionHeading } from '@/components/site/motion-primitives'
import { mentors } from '@/lib/site'

export function Results() {
  return (
    <section id="results" className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 md:py-32">
      <SectionHeading
        eyebrow="Results & news"
        title={
          <>
            Proof, <span className="text-maroon">on record</span>
          </>
        }
        description="Selections, recognition and life at the academy beyond the classroom."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card">
            <div className="relative aspect-[16/10] overflow-hidden bg-muted">
              <Image
                src="/images/operation-guardian.jpg"
                alt="Abhigyan Academy presenting the Operation Guardian roadmap to the Chief Minister of Assam"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
              <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-maroon">
                Initiative
              </p>
              <h3 className="text-balance font-display text-3xl font-bold uppercase leading-none tracking-tight sm:text-4xl">
                Operation Guardian: training the youth of Assam for NDA &amp; CDS
              </h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                We met Hon&apos;ble Chief Minister Dr. Himanta Biswa Sarma to present the roadmap
                for Operation Guardian, a specialised programme to make top-tier defence training
                accessible across the state and inspire more young Assamese candidates to earn
                the commission.
              </p>
            </div>
          </article>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <Reveal delay={0.08}>
            <article className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card">
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src="/images/sainik-school-results.jpg"
                  alt="Results board showing eight Abhigyan Academy students who cleared the All India Sainik School Entrance Exam 2025"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-2 p-6">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-maroon">
                  AISSEE 2025
                </p>
                <h3 className="text-balance font-display text-2xl font-bold uppercase leading-none tracking-tight sm:text-3xl">
                  8 students clear the Sainik School entrance
                </h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">
                  An important first step towards the Armed Forces. Starting early with the right
                  preparation, guidance and discipline makes all the difference.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.16} className="flex-1">
            <article className="flex h-full flex-col justify-between gap-6 rounded-sm bg-maroon p-6 text-maroon-foreground sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.2em]">
                  Beyond the classroom
                </p>
                <Trophy aria-hidden="true" className="size-7 text-accent" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-balance font-display text-2xl font-bold uppercase leading-none tracking-tight sm:text-3xl">
                  Runner-up, 1st AKM Futsal Championship 2026
                </h3>
                <p className="text-pretty leading-relaxed text-maroon-foreground/85">
                  Sport builds discipline, teamwork, leadership and resilience — qualities every
                  future officer must possess.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Mentors() {
  return (
    <section id="mentors" className="border-y border-border bg-secondary">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 md:py-32">
        <SectionHeading
          eyebrow="Mentors"
          title="Dedicated mentors, trusted guides"
          description="Our faculty includes defence veterans and subject experts who ensure complete preparation for your exams."
        />

        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {mentors.map((mentor, index) => (
            <li key={mentor.name}>
              <Reveal delay={index * 0.07} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-sm bg-card">
                  <div className="relative aspect-square overflow-hidden bg-card">
                    <Image
                      src={mentor.image}
                      alt={`Portrait of ${mentor.name}`}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-1 border-t-2 border-accent p-4">
                    <h3 className="text-balance font-display text-xl font-bold uppercase leading-tight">
                      {mentor.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{mentor.role}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
