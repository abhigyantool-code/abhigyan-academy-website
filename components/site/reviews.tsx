import { Star } from 'lucide-react'

import { SectionHeading } from '@/components/site/motion-primitives'
import { reviews } from '@/lib/site'
import { cn } from '@/lib/utils'

function Stars({ className }: { className?: string }) {
  return (
    <span className={cn('flex gap-0.5 text-accent', className)} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className="size-4 fill-current" />
      ))}
    </span>
  )
}

function ReviewCard({ review }: { review: (typeof reviews)[number] }) {
  return (
    <figure className="flex w-80 shrink-0 flex-col justify-between gap-6 rounded-sm border border-border bg-card p-6 sm:w-96">
      <div className="flex flex-col gap-4">
        <Stars />
        <blockquote className="text-pretty leading-relaxed">{review.text}</blockquote>
      </div>
      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-10 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground"
        >
          {review.name.charAt(0)}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-semibold">{review.name}</span>
          <span className="text-sm text-muted-foreground">Google review</span>
        </span>
      </figcaption>
    </figure>
  )
}

function Row({ items, reverse }: { items: typeof reviews; reverse?: boolean }) {
  return (
    <div className="group flex overflow-hidden marquee-mask">
      <div
        className={cn(
          'flex w-max [--marquee-duration:60s] group-hover:[animation-play-state:paused]',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        )}
      >
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden={group === 1 ? true : undefined}
            className="flex shrink-0 gap-5 pr-5"
          >
            {items.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Reviews() {
  return (
    <section id="reviews" className="flex flex-col gap-12 py-20 md:py-32">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 md:px-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="In their words"
          title={
            <>
              What our students <span className="text-maroon">say</span>
            </>
          }
        />
        <div className="flex items-center gap-4 border-l-2 border-accent pl-4">
          <span className="font-display text-5xl font-extrabold leading-none">322</span>
          <span className="flex flex-col gap-1">
            <Stars />
            <span className="text-sm text-muted-foreground">
              Google reviews, rated <strong className="text-foreground">Excellent</strong>
            </span>
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <Row items={reviews.slice(0, 3)} />
        <Row items={reviews.slice(3)} reverse />
      </div>
    </section>
  )
}
