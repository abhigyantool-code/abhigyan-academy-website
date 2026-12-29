import {
  ArrowUpRight,
  BedDouble,
  ClipboardCheck,
  Infinity as InfinityIcon,
  MonitorPlay,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react'

import { Reveal, SectionHeading } from '@/components/site/motion-primitives'
import { site } from '@/lib/site'

const advantages = [
  {
    icon: ShieldCheck,
    title: 'Ex-army mentorship',
    text: 'Learn from defence veterans who have lived the life you are preparing for.',
  },
  {
    icon: ClipboardCheck,
    title: 'Weekly mock tests',
    text: 'Regular testing and up-to-date study material, so the real paper feels familiar.',
  },
  {
    icon: MonitorPlay,
    title: 'Offline & online batches',
    text: 'Flexible timings in the classroom in Guwahati or live from wherever you are.',
  },
  {
    icon: BedDouble,
    title: 'Hostel & PG support',
    text: 'Help finding a place to stay for students joining from outside Guwahati.',
  },
  {
    icon: Wallet,
    title: 'EMI options',
    text: 'Spread the fee so cost never stands between you and your preparation.',
  },
]

export function Advantages() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 md:py-32">
        <SectionHeading
          tone="dark"
          eyebrow="Why Abhigyan"
          title="Everything a serious aspirant needs"
          description="The most result-driven defence institute in the Northeast, built around what actually gets candidates selected."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="md:col-span-2 lg:col-span-2 lg:row-span-2">
            <article className="flex h-full flex-col justify-between gap-10 rounded-sm bg-accent p-7 text-accent-foreground sm:p-10">
              <InfinityIcon aria-hidden="true" className="size-12" strokeWidth={1.5} />
              <div className="flex flex-col gap-4">
                <h3 className="text-balance font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl">
                  Lifetime coaching till selection
                </h3>
                <p className="max-w-xl text-pretty text-lg leading-relaxed">
                  We provide continuous training until you achieve success. Enrol once, and you
                  can keep preparing with us for as many attempts as it takes.
                </p>
              </div>
            </article>
          </Reveal>

          {advantages.map((item, index) => (
            <Reveal
              key={item.title}
              delay={(index % 3) * 0.06}
              className={index === advantages.length - 1 ? 'md:max-lg:col-span-2' : undefined}
            >
              <article className="flex h-full flex-col gap-5 rounded-sm border border-ink-border p-6 transition-colors duration-300 hover:border-accent sm:p-7">
                <item.icon aria-hidden="true" className="size-7 text-accent" strokeWidth={1.5} />
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-bold uppercase leading-none">
                    {item.title}
                  </h3>
                  <p className="leading-relaxed text-ink-muted">{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal className="md:col-span-2 lg:col-span-3">
            <a
              href={site.appHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-5 rounded-sm bg-primary p-6 transition-colors duration-300 hover:bg-primary/80 sm:flex-row sm:items-center sm:justify-between sm:p-7"
            >
              <span className="flex items-center gap-5">
                <Smartphone
                  aria-hidden="true"
                  className="size-7 shrink-0 text-accent"
                  strokeWidth={1.5}
                />
                <span className="flex flex-col gap-1">
                  <span className="font-display text-2xl font-bold uppercase leading-none">
                    The Abhigyan learning app
                  </span>
                  <span className="leading-relaxed text-ink-muted">
                    Exclusive access for enrolled students. Classes and tests in your pocket.
                  </span>
                </span>
              </span>
              <span className="inline-flex items-center gap-2 font-display text-base font-bold uppercase tracking-wider text-accent">
                Get it on Google Play
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
