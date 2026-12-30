'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

import { MobileActionBar, SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { cn } from '@/lib/utils'

const HUB_LINKS = [
  { href: '/check', label: 'Eligibility Check' },
  { href: '/courses', label: 'All Entries' },
  { href: '/compare', label: 'Compare' },
  { href: '/notifications', label: 'Notifications' },
  { href: '/resources', label: 'Resources' },
  { href: '/progress', label: 'Progress' },
  { href: '/saved', label: 'Saved' },
  { href: '/dashboard', label: 'Dashboard' },
]

export function FeatureShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader solidDefault />

      <div className="pt-16 md:pt-20">
        <nav
          aria-label="Defence Career Hub"
          className="border-b border-border bg-secondary/70"
        >
          <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-5 py-2.5 md:px-8">
            {HUB_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href === '/courses' && pathname.startsWith('/courses/'))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-sm px-3.5 font-display text-sm font-semibold uppercase tracking-wider transition-colors',
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground/75 hover:bg-card hover:text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        </nav>
      </div>

      <main className="flex-1">{children}</main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  )
}
