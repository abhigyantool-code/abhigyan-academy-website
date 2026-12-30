'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

const SESSION_KEY = 'dcn_session_id'

function getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop'
  const w = window.innerWidth
  if (w < 768) return 'mobile'
  if (w < 1024) return 'tablet'
  return 'desktop'
}

export function AnalyticsTracker() {
  const pathname = usePathname()
  const startedAtRef = useRef<number>(Date.now())
  const sessionIdRef = useRef<string>('')

  useEffect(() => {
    if (typeof window === 'undefined') return
    let sessionId = window.sessionStorage.getItem(SESSION_KEY)
    if (!sessionId) {
      sessionId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
      window.sessionStorage.setItem(SESSION_KEY, sessionId)
      fetch('/api/analytics/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          entryPage: pathname,
          device: getDeviceType(),
        }),
      }).catch(() => {})
    }
    sessionIdRef.current = sessionId
    startedAtRef.current = Date.now()

    const interval = window.setInterval(() => {
      const durationSec = Math.round((Date.now() - startedAtRef.current) / 1000)
      fetch('/api/analytics/session', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: sessionIdRef.current, durationSec }),
      }).catch(() => {})
    }, 30_000)

    const onUnload = () => {
      if (!navigator.sendBeacon) return
      const durationSec = Math.round((Date.now() - startedAtRef.current) / 1000)
      const blob = new Blob(
        [JSON.stringify({ sessionId: sessionIdRef.current, durationSec })],
        { type: 'application/json' },
      )
      navigator.sendBeacon('/api/analytics/session', blob)
    }

    window.addEventListener('beforeunload', onUnload)
    return () => {
      window.clearInterval(interval)
      window.removeEventListener('beforeunload', onUnload)
    }
    // Initialize session once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!sessionIdRef.current) return
    fetch('/api/analytics/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: sessionIdRef.current,
        eventName: 'page_view',
        path: pathname,
      }),
    }).catch(() => {})
  }, [pathname])

  return null
}
