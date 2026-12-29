'use client'

import { animate, motion, MotionConfig, useInView } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

const EASE = [0.22, 1, 0.36, 1] as const

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

export function Counter({
  to,
  suffix = '',
  className,
}: {
  to: number
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (value) => {
        if (ref.current) {
          ref.current.textContent = Math.round(value).toLocaleString('en-IN') + suffix
        }
      },
    })
    return () => controls.stop()
  }, [inView, to, suffix])

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {to.toLocaleString('en-IN') + suffix}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  className,
}: {
  eyebrow: string
  title: ReactNode
  description?: string
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <Reveal className={cn('flex max-w-3xl flex-col gap-4', className)}>
      <p
        className={cn(
          'flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.25em]',
          tone === 'dark' ? 'text-accent' : 'text-maroon',
        )}
      >
        <span aria-hidden="true" className="h-px w-8 bg-current" />
        {eyebrow}
      </p>
      <h2 className="text-balance font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'text-pretty text-base leading-relaxed sm:text-lg',
            tone === 'dark' ? 'text-ink-muted' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
