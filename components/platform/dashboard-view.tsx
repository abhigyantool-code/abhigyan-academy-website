'use client'

import {
  IconArrowRight,
  IconBell,
  IconBookmark,
  IconBook,
  IconChecks,
  IconLogin,
  IconLogout,
  IconRoute,
  IconScale,
} from '@tabler/icons-react'
import { collection, getDocs, limit, query, where } from 'firebase/firestore'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { useAuth } from '@/components/auth-provider'
import { getCourseBySlug } from '@/lib/courses'
import { db } from '@/lib/firebase'
import { handleFirestoreError, OperationType } from '@/lib/firestore-errors'

const QUICK_LINKS = [
  {
    href: '/check',
    title: 'Eligibility Check',
    desc: 'Re-run your age, stream, and force match.',
    icon: IconChecks,
  },
  {
    href: '/compare',
    title: 'Compare Entries',
    desc: 'Inspect pay, age limits, and selection side by side.',
    icon: IconScale,
  },
  {
    href: '/progress',
    title: 'Preparation Progress',
    desc: 'Update milestones from Aspirant to Commissioned.',
    icon: IconRoute,
  },
  {
    href: '/saved',
    title: 'Saved Entries',
    desc: 'Review your bookmarked exams and shortlist.',
    icon: IconBookmark,
  },
  {
    href: '/notifications',
    title: 'Exam Notifications',
    desc: 'Check upcoming cycles and request WhatsApp alerts.',
    icon: IconBell,
  },
  {
    href: '/resources',
    title: 'Study Resources',
    desc: 'Official question archives, books, and PFT plans.',
    icon: IconBook,
  },
]

export function DashboardView() {
  const { user, profile, authReady, logOut } = useAuth()
  const [savedCount, setSavedCount] = useState(0)
  const [milestoneCount, setMilestoneCount] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!authReady) return
    if (!user) {
      setSavedCount(0)
      setMilestoneCount(0)
      setLoading(false)
      return
    }

    let cancelled = false
    setLoading(true)

    const savedQuery = query(
      collection(db, 'users', user.uid, 'savedCourses'),
      where('userId', '==', user.uid),
      limit(50),
    )
    const progressQuery = query(
      collection(db, 'users', user.uid, 'progress'),
      where('userId', '==', user.uid),
      limit(50),
    )

    Promise.all([getDocs(savedQuery), getDocs(progressQuery)])
      .then(([savedSnap, progressSnap]) => {
        if (cancelled) return
        setSavedCount(savedSnap.size)
        let total = 0
        progressSnap.forEach((d) => {
          const data = d.data()
          if (Array.isArray(data.completedSteps)) {
            total += data.completedSteps.length
          }
        })
        setMilestoneCount(total)
      })
      .catch((err) => {
        handleFirestoreError(err, OperationType.LIST, `users/${user.uid}`)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [authReady, user])

  const eligibleSlugs = profile?.lastEligibleSlugs ?? []
  const lastCheckedLabel = profile?.lastCheckedAt
    ? new Date(profile.lastCheckedAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <div className="flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-maroon">
            Aspirant Hub
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-5xl">
            {user ? profile?.fullName || user.displayName || 'Your Dashboard' : 'Student Dashboard'}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {user
              ? user.email
              : 'Sign in optionally with Google to keep your eligibility check, bookmarks, and milestones synced.'}
          </p>
        </div>

        {user ? (
          <button
            type="button"
            onClick={() => logOut()}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-sm border border-border bg-card px-4 font-display text-sm font-bold uppercase tracking-wider text-foreground transition-colors hover:border-maroon hover:text-maroon"
          >
            <IconLogout className="size-4" aria-hidden="true" />
            Sign Out
          </button>
        ) : null}
      </div>

      {!authReady || loading ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-sm border border-border bg-card"
            />
          ))}
        </div>
      ) : !user ? (
        <div className="mt-8 rounded-sm border border-border bg-card p-8 text-center">
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight">
            Sync your defence preparation
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            You can run the Eligibility Checker anytime without signing in. Sign in with
            Google when you want to bookmark entries and track milestones across devices.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/login?next=/dashboard"
              className="inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-6 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-ink"
            >
              <IconLogin className="size-4" aria-hidden="true" />
              Sign in with Google
            </Link>
            <Link
              href="/check"
              className="inline-flex h-11 items-center rounded-sm bg-accent px-5 font-display text-sm font-bold uppercase tracking-wider text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              Check Eligibility
            </Link>
          </div>
        </div>
      ) : (
        <>
          <section className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-sm border border-border bg-card p-5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Latest Eligible Matches
              </p>
              <p className="mt-2 font-display text-4xl font-extrabold tabular-nums text-primary">
                {eligibleSlugs.length}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {lastCheckedLabel ? `Last checked ${lastCheckedLabel}` : 'Not checked yet'}
              </p>
            </div>
            <div className="rounded-sm border border-border bg-card p-5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Saved Entries
              </p>
              <p className="mt-2 font-display text-4xl font-extrabold tabular-nums text-primary">
                {savedCount}
              </p>
              <Link
                href="/saved"
                className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-maroon hover:underline"
              >
                Manage shortlist
                <IconArrowRight className="size-3" aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-sm border border-border bg-card p-5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Completed Milestones
              </p>
              <p className="mt-2 font-display text-4xl font-extrabold tabular-nums text-primary">
                {milestoneCount}
              </p>
              <Link
                href="/progress"
                className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-maroon hover:underline"
              >
                Update checklist
                <IconArrowRight className="size-3" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {eligibleSlugs.length > 0 ? (
            <section className="mt-8 rounded-sm bg-ink p-6 text-ink-foreground">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Your Last Eligibility Result
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight">
                    Eligible Defence Entries
                  </h2>
                </div>
                <Link
                  href="/check"
                  className="inline-flex h-10 items-center rounded-sm bg-accent px-4 font-display text-sm font-bold uppercase tracking-wider text-accent-foreground transition-transform hover:-translate-y-0.5"
                >
                  Re-check Eligibility
                </Link>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {eligibleSlugs.map((slug) => {
                  const course = getCourseBySlug(slug)
                  if (!course) return null
                  return (
                    <Link
                      key={slug}
                      href={`/courses/${slug}`}
                      className="rounded-sm border border-ink-border bg-primary/40 px-3.5 py-2 font-display text-sm font-bold uppercase tracking-wider text-ink-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      {course.name}
                    </Link>
                  )
                })}
              </div>
            </section>
          ) : null}
        </>
      )}

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold uppercase tracking-tight">
          Quick Access Tools
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_LINKS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-sm border border-border bg-card p-5 transition-colors hover:border-primary"
              >
                <div>
                  <div className="flex size-10 items-center justify-center rounded-sm bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-display text-xs font-bold uppercase tracking-wider text-primary group-hover:text-maroon">
                  Open
                  <IconArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
