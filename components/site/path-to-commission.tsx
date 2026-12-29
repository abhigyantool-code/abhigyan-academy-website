'use client'

import { motion, useInView, useScroll, useSpring } from 'motion/react'
import Image from 'next/image'
import { useRef } from 'react'

import { SectionHeading } from '@/components/site/motion-primitives'
import { pathSteps } from '@/lib/site'
import { cn } from '@/lib/utils'

function Step({
  step,
  index,
}: {
  step: (typeof pathSteps)[number]
  index: number
}) {
  const ref = useRef<HTMLLIElement>(null)
  const reached = useInView(ref, { margin: '0px 0px -45% 0px' })

  return (
    <li ref={ref} className="relative flex gap-6 pb-14 last:pb-0 sm:gap-10 sm:pb-20">
      {index === pathSteps.length - 1 ? (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 top-11 w-11 bg-background sm:top-14 sm:w-14"
        />
      ) : null}
      <span
        className={cn(
          'relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border-2 font-display text-lg font-bold transition-colors duration-500 sm:size-14 sm:text-xl',
          reached
            ? 'border-accent bg-accent text-accent-foreground'
            : 'border-border bg-background text-muted-foreground',
        )}
      >
        {index + 1}
      </span>

      <div
        className={cn(
          'flex flex-col gap-3 pt-1 transition-[opacity,transform] duration-700 ease-out sm:pt-2',
          reached ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-35',
        )}
      >
        <h3 className="font-display text-3xl font-bold uppercase leading-none tracking-tight sm:text-5xl">
          {step.stage}
        </h3>
        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground sm:text-lg">
          {step.detail}
        </p>
        <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-maroon">
          {step.support}
        </p>
      </div>
    </li>
  )
}

export function PathToCommission() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 55%', 'end 55%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <section id="path" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="flex flex-col gap-8 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="The path to commission"
              title={
                <>
                  From aspirant <span className="text-maroon">to officer</span>
                </>
              }
              description="Selection is a sequence, and each stage asks for something different. We train you for all of them."
            />
            <div className="relative hidden aspect-[4/5] max-h-[26rem] overflow-hidden rounded-sm bg-muted lg:block">
              <Image
                src="/images/training-ground.webp"
                alt="Defence aspirants on an early morning training run"
                fill
                sizes="(min-width: 1024px) 35vw, 0px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol ref={listRef} className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[1.375rem] top-0 w-0.5 -translate-x-1/2 bg-border sm:left-7"
            />
            <motion.span
              aria-hidden="true"
              className="absolute bottom-0 left-[1.375rem] top-0 w-0.5 -translate-x-1/2 origin-top bg-accent sm:left-7"
              style={{ scaleY: progress }}
            />
            {pathSteps.map((step, index) => (
              <Step key={step.stage} step={step} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
