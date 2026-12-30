'use client'

import { Menu, Phone, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { navLinks, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader({ solidDefault = false }: { solidDefault?: boolean }) {
  const { scrollY, scrollYProgress } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (value) => {
    setScrolled(value > 40)
  })

  const solid = solidDefault || scrolled || open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 text-ink-foreground transition-colors duration-300',
        solid ? 'border-b border-ink-border bg-ink/95 backdrop-blur-sm' : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.png"
            alt=""
            width={44}
            height={44}
            className="size-10 rounded-full md:size-11"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-xl font-bold uppercase tracking-wide">
              {site.name}
            </span>
            <span className="whitespace-nowrap text-xs uppercase tracking-[0.2em] text-ink-muted">
              Estd. {site.established}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={`/${link.href}`}
              className="group relative shrink-0 whitespace-nowrap py-2 text-sm font-medium tracking-wide text-ink-foreground/85 transition-colors hover:text-ink-foreground"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-ink-foreground/85 transition-colors hover:text-accent xl:flex"
          >
            <Phone aria-hidden="true" className="size-4" />
            {site.phoneDisplay}
          </a>
          <Link
            href="/check"
            onClick={() => setOpen(false)}
            className="hidden h-10 shrink-0 items-center whitespace-nowrap rounded-sm bg-accent px-5 font-display text-base font-bold uppercase tracking-wider text-accent-foreground transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            Check Eligibility
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-sm border border-ink-border lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="overflow-hidden border-t border-ink-border bg-ink lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col px-5 py-4">
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-ink-border last:border-b-0">
                  <Link
                    href={`/${link.href}`}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-display text-2xl font-semibold uppercase tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <Link
                  href="/check"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-12 w-full items-center justify-center rounded-sm bg-accent px-5 font-display text-base font-bold uppercase tracking-wider text-accent-foreground"
                >
                  Check Eligibility
                </Link>
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  )
}
