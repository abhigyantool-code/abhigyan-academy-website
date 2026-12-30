import { ArrowUpRight, Phone } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { courses, navLinks, site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-border bg-ink pb-24 text-ink-foreground md:pb-0">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="flex items-center gap-4">
              <Image
                src="/images/logo.png"
                alt="Abhigyan Academy crest"
                width={64}
                height={64}
                className="size-16 rounded-full"
              />
              <div className="flex flex-col leading-none">
                <span className="font-display text-3xl font-bold uppercase tracking-wide">
                  {site.name}
                </span>
                <span className="pt-1 text-sm uppercase tracking-[0.2em] text-ink-muted">
                  {site.tagline}
                </span>
              </div>
            </div>
            <p className="max-w-sm leading-relaxed text-ink-muted">{site.address}</p>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-3 self-start font-display text-2xl font-bold transition-colors hover:text-accent"
            >
              <Phone aria-hidden="true" className="size-5 text-accent" />
              {site.phoneDisplay}
            </a>
          </div>

          <nav aria-label="Courses" className="flex flex-col gap-4 lg:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Courses
            </h2>
            <ul className="flex flex-col gap-2.5">
              {courses.map((course) => (
                <li key={course.id}>
                  <Link
                    href="/#courses"
                    className="text-ink-foreground/85 transition-colors hover:text-accent"
                  >
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer" className="flex flex-col gap-4 lg:col-span-2">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Academy
            </h2>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`/${link.href}`}
                    className="text-ink-foreground/85 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/check"
                  className="text-ink-foreground/85 transition-colors hover:text-accent"
                >
                  Eligibility Checker
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col gap-4 lg:col-span-2">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Follow
            </h2>
            <ul className="flex flex-col gap-2.5">
              {[...site.socials, { label: 'Learning app', href: site.appHref }].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink-foreground/85 transition-colors hover:text-accent"
                  >
                    {item.label}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="select-none text-center font-display text-[21vw] font-extrabold uppercase leading-[0.8] tracking-tight text-ink-foreground/10 lg:text-[17rem]"
        >
          Abhigyan
        </p>
      </div>

      <div className="border-t border-ink-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-sm text-ink-muted md:px-8">
          <p className="max-w-4xl text-xs leading-relaxed text-ink-muted/85">
            Disclaimer: Abhigyan Academy is a private educational and coaching institute and is{' '}
            <strong className="font-semibold text-ink-foreground">
              not associated, affiliated, or endorsed
            </strong>{' '}
            by the Indian Army, Indian Air Force, Indian Navy, Coast Guard, or the Ministry of
            Defence, Government of India. Always verify official recruitment details on the
            respective government portals before applying.
          </p>
          <p>
            © {new Date().getFullYear()} {site.name}, Guwahati. Estd. {site.established}.
          </p>
        </div>
      </div>
    </footer>
  )
}

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-ink-border bg-ink pb-[env(safe-area-inset-bottom)] md:hidden">
      <a
        href={site.phoneHref}
        className="flex h-14 items-center justify-center gap-2 font-display text-base font-bold uppercase tracking-wider text-ink-foreground"
      >
        <Phone aria-hidden="true" className="size-4 text-accent" />
        Call now
      </a>
      <Link
        href="/check"
        className="flex h-14 items-center justify-center bg-accent font-display text-base font-bold uppercase tracking-wider text-accent-foreground"
      >
        Check Eligibility
      </Link>
    </div>
  )
}
