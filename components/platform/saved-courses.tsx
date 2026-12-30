'use client'

import {
  IconArrowRight,
  IconBookmark,
  IconLogin,
  IconScale,
  IconTrash,
} from '@tabler/icons-react'
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  where,
} from 'firebase/firestore'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { useAuth } from '@/components/auth-provider'
import { getCourseBySlug } from '@/lib/courses'
import { db } from '@/lib/firebase'
import { handleFirestoreError, OperationType } from '@/lib/firestore-errors'

interface SavedCourseRecord {
  userId: string
  courseSlug: string
  courseName: string
  force: string
}

export function SavedCourses() {
  const { user, authReady } = useAuth()
  const [items, setItems] = useState<SavedCourseRecord[]>([])
  const [loading, setLoading] = useState(false)
  const [busySlug, setBusySlug] = useState<string | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!authReady) return
    if (!user) {
      setItems([])
      setLoading(false)
      return
    }

    let cancelled = false
    setLoading(true)
    setError('')

    const q = query(
      collection(db, 'users', user.uid, 'savedCourses'),
      where('userId', '==', user.uid),
      limit(50),
    )

    getDocs(q)
      .then((snap) => {
        if (cancelled) return
        const rows: SavedCourseRecord[] = []
        snap.forEach((docSnap) => {
          const data = docSnap.data() as SavedCourseRecord
          rows.push({
            userId: data.userId,
            courseSlug: data.courseSlug || docSnap.id,
            courseName: data.courseName,
            force: data.force,
          })
        })
        setItems(rows)
      })
      .catch((err) => {
        if (!cancelled) {
          setError('Could not load your saved entries right now.')
        }
        handleFirestoreError(err, OperationType.LIST, `users/${user.uid}/savedCourses`)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [authReady, user])

  async function removeSaved(slug: string) {
    if (!user) return
    setBusySlug(slug)
    setError('')
    const ref = doc(db, 'users', user.uid, 'savedCourses', slug)
    try {
      await deleteDoc(ref)
      setItems((prev) => prev.filter((item) => item.courseSlug !== slug))
    } catch (err) {
      setError('Could not remove saved course. Please try again.')
      handleFirestoreError(err, OperationType.DELETE, ref.path)
    } finally {
      setBusySlug(null)
    }
  }

  const compareQuery = items
    .slice(0, 3)
    .map((item) => item.courseSlug)
    .join(',')

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <div className="flex flex-col gap-4 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-maroon">
            Shortlist
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-5xl">
            Saved Entries
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Bookmark the defence and maritime entries you are targeting and compare them
            side by side.
          </p>
        </div>

        {items.length >= 2 ? (
          <Link
            href={`/compare?courses=${encodeURIComponent(compareQuery)}`}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-sm bg-accent px-5 font-display text-sm font-bold uppercase tracking-wider text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            <IconScale className="size-4" aria-hidden="true" />
            Compare Saved
          </Link>
        ) : null}
      </div>

      {!authReady || loading ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-44 animate-pulse rounded-sm border border-border bg-card"
            />
          ))}
        </div>
      ) : !user ? (
        <div className="mt-8 rounded-sm border border-border bg-card p-8 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
            <IconBookmark className="size-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight">
            Sign in to view saved entries
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Keep your shortlisted exams organized in one place with your Google account.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/login?next=/saved"
              className="inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-6 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-ink"
            >
              <IconLogin className="size-4" aria-hidden="true" />
              Sign in with Google
            </Link>
            <Link
              href="/courses"
              className="inline-flex h-11 items-center rounded-sm border border-border bg-background px-5 font-display text-sm font-bold uppercase tracking-wider text-foreground transition-colors hover:border-primary"
            >
              Browse All Entries
            </Link>
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-8 rounded-sm border border-border bg-card p-8 text-center">
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight">
            No saved entries yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Explore all defence and maritime entries or run the eligibility checker to
            bookmark the best matches for you.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/check"
              className="inline-flex h-11 items-center rounded-sm bg-accent px-6 font-display text-sm font-bold uppercase tracking-wider text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              Check Eligibility
            </Link>
            <Link
              href="/courses"
              className="inline-flex h-11 items-center rounded-sm border border-border bg-background px-5 font-display text-sm font-bold uppercase tracking-wider text-foreground transition-colors hover:border-primary"
            >
              Browse Entries
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8">
          {error ? (
            <p
              role="alert"
              className="mb-5 rounded-sm border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              {error}
            </p>
          ) : null}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const details = getCourseBySlug(item.courseSlug)
              return (
                <article
                  key={item.courseSlug}
                  className="flex flex-col justify-between rounded-sm border border-border bg-card p-5"
                >
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-maroon">
                      {item.force}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight">
                      {item.courseName}
                    </h2>
                    {details ? (
                      <div className="mt-3 flex flex-col gap-1 text-sm text-muted-foreground">
                        <p>{details.ageLabel}</p>
                        <p>{details.minQualification}</p>
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                    <Link
                      href={`/courses/${item.courseSlug}`}
                      className="inline-flex items-center gap-1 font-display text-sm font-bold uppercase tracking-wider text-primary hover:text-maroon"
                    >
                      View Details
                      <IconArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      disabled={busySlug === item.courseSlug}
                      onClick={() => removeSaved(item.courseSlug)}
                      aria-label={`Remove ${item.courseName}`}
                      className="inline-flex items-center gap-1 rounded-sm border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-destructive hover:text-destructive disabled:opacity-50"
                    >
                      <IconTrash className="size-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
