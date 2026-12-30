'use client'

import { IconCheck, IconLogin, IconRoute } from '@tabler/icons-react'
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { useAuth } from '@/components/auth-provider'
import { DEFENCE_COURSES, PROGRESS_STEPS, type ProgressStepId } from '@/lib/courses'
import { db } from '@/lib/firebase'
import { handleFirestoreError, OperationType } from '@/lib/firestore-errors'
import { cn } from '@/lib/utils'

export function ProgressTracker() {
  const { user, authReady } = useAuth()
  const [progressMap, setProgressMap] = useState<Record<string, ProgressStepId[]>>({})
  const [existingDocs, setExistingDocs] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(false)
  const [busyKey, setBusyKey] = useState<string | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!authReady) return
    if (!user) {
      setProgressMap({})
      setExistingDocs(new Set())
      setLoading(false)
      return
    }

    let cancelled = false
    setLoading(true)
    setError('')

    const q = query(
      collection(db, 'users', user.uid, 'progress'),
      where('userId', '==', user.uid),
      limit(50),
    )

    getDocs(q)
      .then((snap) => {
        if (cancelled) return
        const nextMap: Record<string, ProgressStepId[]> = {}
        const nextExisting = new Set<string>()
        snap.forEach((docSnap) => {
          const data = docSnap.data()
          nextExisting.add(docSnap.id)
          if (Array.isArray(data.completedSteps)) {
            nextMap[docSnap.id] = data.completedSteps as ProgressStepId[]
          }
        })
        setProgressMap(nextMap)
        setExistingDocs(nextExisting)
      })
      .catch((err) => {
        if (!cancelled) {
          setError('Could not load your saved milestones right now.')
        }
        handleFirestoreError(err, OperationType.LIST, `users/${user.uid}/progress`)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [authReady, user])

  async function toggleStep(courseSlug: string, stepId: ProgressStepId) {
    if (!user) return
    const key = `${courseSlug}:${stepId}`
    setBusyKey(key)
    setError('')

    const current = progressMap[courseSlug] ?? []
    const hasStep = current.includes(stepId)
    const nextSteps = hasStep
      ? current.filter((s) => s !== stepId)
      : [...current, stepId]

    const ref = doc(db, 'users', user.uid, 'progress', courseSlug)
    const exists = existingDocs.has(courseSlug)

    try {
      if (exists) {
        await updateDoc(ref, {
          completedSteps: nextSteps,
          updatedAt: serverTimestamp(),
        })
      } else {
        await setDoc(ref, {
          userId: user.uid,
          courseSlug,
          completedSteps: nextSteps,
          updatedAt: serverTimestamp(),
        })
        setExistingDocs((prev) => new Set(prev).add(courseSlug))
      }
      setProgressMap((prev) => ({
        ...prev,
        [courseSlug]: nextSteps,
      }))
    } catch (err) {
      setError('Could not save your milestone update. Please try again.')
      handleFirestoreError(
        err,
        exists ? OperationType.UPDATE : OperationType.CREATE,
        ref.path,
      )
    } finally {
      setBusyKey(null)
    }
  }

  const totalMilestones = DEFENCE_COURSES.length * PROGRESS_STEPS.length
  const completedTotal = Object.values(progressMap).reduce(
    (sum, steps) => sum + steps.length,
    0,
  )

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <div className="flex flex-col gap-4 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-maroon">
            Preparation Tracker
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-5xl">
            Track Your Journey
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Mark milestones across NDA, CDS, AFCAT, Agniveer, and Merchant Navy — from
            shortlisting an entry to final selection.
          </p>
        </div>

        {user ? (
          <div className="shrink-0 rounded-sm border border-border bg-card px-5 py-3 text-left md:text-right">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Completed Milestones
            </p>
            <p className="mt-0.5 font-display text-3xl font-extrabold tabular-nums text-primary">
              {completedTotal}
              <span className="text-lg font-semibold text-muted-foreground">
                {' '}
                / {totalMilestones}
              </span>
            </p>
          </div>
        ) : null}
      </div>

      {!authReady || loading ? (
        <div className="mt-8 grid gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-sm border border-border bg-card"
            />
          ))}
        </div>
      ) : !user ? (
        <div className="mt-8 rounded-sm border border-border bg-card p-8 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
            <IconRoute className="size-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight">
            Sign in to save your milestones
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Your preparation checklist is synced privately to your Google account so you can
            track progress across phone and desktop.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/login?next=/progress"
              className="inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-6 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-ink"
            >
              <IconLogin className="size-4" aria-hidden="true" />
              Sign in with Google
            </Link>
            <Link
              href="/check"
              className="inline-flex h-11 items-center rounded-sm border border-border bg-background px-5 font-display text-sm font-bold uppercase tracking-wider text-foreground transition-colors hover:border-primary"
            >
              Run Eligibility Check
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-5">
          {error ? (
            <p
              role="alert"
              className="rounded-sm border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              {error}
            </p>
          ) : null}

          {DEFENCE_COURSES.map((course) => {
            const done = progressMap[course.slug] ?? []
            const pct = Math.round((done.length / PROGRESS_STEPS.length) * 100)

            return (
              <section
                key={course.slug}
                className="rounded-sm border border-border bg-card p-5 sm:p-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-maroon">
                      {course.force}
                    </p>
                    <h2 className="mt-0.5 font-display text-2xl font-bold uppercase tracking-tight">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="transition-colors hover:text-primary"
                      >
                        {course.name}
                      </Link>
                    </h2>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm font-bold tabular-nums text-primary">
                      {pct}% complete
                    </span>
                    <div className="h-2 w-28 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                  {PROGRESS_STEPS.map((step) => {
                    const checked = done.includes(step.id)
                    const isBusy = busyKey === `${course.slug}:${step.id}`
                    return (
                      <button
                        key={step.id}
                        type="button"
                        disabled={isBusy}
                        onClick={() => toggleStep(course.slug, step.id)}
                        className={cn(
                          'flex flex-col items-start gap-1.5 rounded-sm border p-3 text-left transition-colors disabled:opacity-60',
                          checked
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-background text-foreground hover:border-primary/60 hover:bg-secondary/60',
                        )}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold uppercase tracking-wide">
                            {step.label}
                          </span>
                          <span
                            className={cn(
                              'flex size-5 shrink-0 items-center justify-center rounded-full border',
                              checked
                                ? 'border-accent bg-accent text-accent-foreground'
                                : 'border-border bg-card',
                            )}
                          >
                            {checked ? (
                              <IconCheck className="size-3" strokeWidth={3} aria-hidden="true" />
                            ) : null}
                          </span>
                        </div>
                        <p
                          className={cn(
                            'text-xs leading-snug',
                            checked ? 'text-primary-foreground/85' : 'text-muted-foreground',
                          )}
                        >
                          {step.description}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}
