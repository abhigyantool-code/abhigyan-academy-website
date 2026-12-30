'use client'

import { IconBrandGoogle, IconShieldCheck } from '@tabler/icons-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

import { useAuth } from '@/components/auth-provider'

function getSafeNextPath(raw: string | null): string {
  if (!raw) return '/dashboard'
  if (raw.startsWith('/') && !raw.startsWith('//') && !raw.includes('://')) {
    return raw
  }
  return '/dashboard'
}

export function LoginClient() {
  const { user, authReady, signInWithGoogle } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const nextPath = getSafeNextPath(searchParams.get('next'))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (authReady && user) {
      router.replace(nextPath)
    }
  }, [authReady, user, nextPath, router])

  async function onGoogleLogin() {
    setBusy(true)
    setError('')
    try {
      await signInWithGoogle()
      router.replace(nextPath)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : ''
      if (msg.includes('popup-closed-by-user')) {
        setError('Sign-in popup was closed before completing.')
      } else {
        setError('Unable to sign in right now. Please allow popups and try again.')
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-md flex-col justify-center px-5 py-16">
      <div className="rounded-sm border border-border bg-card p-8">
        <div className="flex items-center gap-2 text-maroon">
          <IconShieldCheck className="size-5" aria-hidden="true" />
          <span className="font-display text-sm font-semibold uppercase tracking-[0.2em]">
            Optional Student Sync
          </span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-foreground">
          Sign in to Abhigyan Academy
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Sign in with Google to bookmark target entries, track your commissioning milestones, and
          view your eligibility history across devices.
        </p>

        <button
          type="button"
          disabled={busy}
          onClick={onGoogleLogin}
          className="mt-6 flex h-12 w-full items-center justify-center gap-2.5 rounded-sm bg-primary px-5 font-display text-base font-bold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          <IconBrandGoogle className="size-5" aria-hidden="true" />
          {busy ? 'Signing in…' : 'Continue with Google'}
        </button>

        {error ? (
          <p role="alert" className="mt-4 text-xs font-medium text-maroon">
            {error}
          </p>
        ) : null}

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Your profile is private to your account and used solely to personalize your eligibility
          and preparation tracker.
        </p>
      </div>
    </div>
  )
}
