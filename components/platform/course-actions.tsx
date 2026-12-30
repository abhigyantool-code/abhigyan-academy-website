'use client'

import { IconBookmark, IconBookmarkFilled, IconScale } from '@tabler/icons-react'
import { deleteDoc, doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import { useAuth } from '@/components/auth-provider'
import type { DefenceCourse } from '@/lib/courses'
import { db } from '@/lib/firebase'
import { handleFirestoreError, OperationType } from '@/lib/firestore-errors'

export function CourseActions({ course }: { course: DefenceCourse }) {
  const { user, authReady } = useAuth()
  const router = useRouter()
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    if (!authReady || !user) {
      setSaved(false)
      return
    }
    const ref = doc(db, 'users', user.uid, 'savedCourses', course.slug)
    getDoc(ref)
      .then((snap) => setSaved(snap.exists()))
      .catch((err) => handleFirestoreError(err, OperationType.GET, ref.path))
  }, [authReady, user, course.slug])

  async function toggleSave() {
    if (!user) {
      router.push(`/login?next=${encodeURIComponent(`/courses/${course.slug}`)}`)
      return
    }
    setBusy(true)
    setFeedback('')
    const ref = doc(db, 'users', user.uid, 'savedCourses', course.slug)
    try {
      if (saved) {
        await deleteDoc(ref)
        setSaved(false)
        setFeedback('Removed from saved courses.')
      } else {
        await setDoc(ref, {
          userId: user.uid,
          courseSlug: course.slug,
          courseName: course.name.slice(0, 100),
          force: course.force.slice(0, 60),
          createdAt: serverTimestamp(),
        })
        setSaved(true)
        setFeedback('Saved to your account.')
      }
    } catch (err) {
      setFeedback('Could not update bookmark. Please try again.')
      handleFirestoreError(err, saved ? OperationType.DELETE : OperationType.CREATE, ref.path)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/check"
          className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-accent px-5 font-display text-base font-bold uppercase tracking-wider text-accent-foreground transition-transform duration-200 hover:-translate-y-0.5"
        >
          Check Eligibility
        </Link>
        <button
          type="button"
          disabled={busy}
          onClick={toggleSave}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-ink-foreground/35 bg-transparent px-4 text-sm font-semibold text-ink-foreground transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
        >
          {saved ? (
            <>
              <IconBookmarkFilled className="size-4 text-accent" aria-hidden="true" />
              Saved
            </>
          ) : (
            <>
              <IconBookmark className="size-4" aria-hidden="true" />
              Save Course
            </>
          )}
        </button>
        <Link
          href={`/compare?courses=${encodeURIComponent(course.slug)}`}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-ink-foreground/35 px-4 text-sm font-semibold text-ink-foreground/85 transition-colors hover:border-accent hover:text-accent"
        >
          <IconScale className="size-4" aria-hidden="true" />
          Compare
        </Link>
      </div>
      {feedback ? <p className="text-xs text-ink-muted">{feedback}</p> : null}
    </div>
  )
}
