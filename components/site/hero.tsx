'use client'

import { ArrowDown, ArrowRight, Star } from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'
import Image from 'next/image'
import { useRef } from 'react'

import { Counter } from '@/components/site/motion-primitives'

const EASE = [0.22, 1, 0.36, 1] as const

const stats = [
  { value: 30, suffix: '+', label: 'Years of legacy' },
  { value: 5500, suffix: '+', label: 'Students trained' },
  { value: 500, suffix: '+', label: 'Defence selections' },
  { value: 20, suffix: '+', label: 'Expert mentors' },
]

function HeadlineLine({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className="block"
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink text-ink-foreground"
    >
      <motion.div className="absolute inset-0 -z-20 will-change-transform" style={{ y: imageY }}>
        <Image
          src="/images/hero-parade.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover object-[70%_center]"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/30"
      />

      <motion.div
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end gap-8 px-5 pb-24 pt-28 md:px-8 md:pb-14"
        style={{ y: contentY }}
      >
        <motion.p
          className="flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent sm:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          NDA · CDS · AFCAT · CAPF · SSB
        </motion.p>

        <h1 className="font-display text-[clamp(3.75rem,13vw,11rem)] font-extrabold uppercase leading-[0.86] tracking-tight">
          <HeadlineLine delay={0.15}>Think Defence.</HeadlineLine>
          <HeadlineLine delay={0.28}>
            Think <span className="text-accent">Abhigyan.</span>
          </HeadlineLine>
        </h1>

        <motion.div
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
        >
          <p className="max-w-xl text-pretty text-base leading-relaxed text-ink-foreground/85 sm:text-lg">
            Guwahati&apos;s No.1 defence coaching institute. For over 30 years we have prepared
            the Northeast&apos;s future officers with expert mentorship, weekly mock tests and
            lifetime coaching till selection.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#enquire"
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-sm bg-accent px-7 font-display text-lg font-bold uppercase tracking-wider text-accent-foreground transition-transform duration-200 hover:-translate-y-0.5"
            >
              Book a free demo class
              <ArrowRight
                aria-hidden="true"
                className="size-5 transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#courses"
              className="inline-flex h-14 items-center justify-center gap-3 rounded-sm border border-ink-foreground/40 px-7 font-display text-lg font-bold uppercase tracking-wider transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Explore courses
              <ArrowDown aria-hidden="true" className="size-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col gap-6 border-t border-ink-border pt-6 lg:flex-row lg:items-center lg:justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <dl className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4 lg:gap-x-14">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1">
                <dt className="text-sm text-ink-muted">{stat.label}</dt>
                <dd className="font-display text-4xl font-bold leading-none sm:text-5xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>

          <a
            href="#reviews"
            className="flex items-center gap-3 text-sm text-ink-foreground/85 transition-colors hover:text-accent"
          >
            <span className="flex gap-0.5 text-accent" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="size-4 fill-current" />
              ))}
            </span>
            <span>
              Rated <strong className="font-semibold">Excellent</strong> across 322 Google reviews
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
