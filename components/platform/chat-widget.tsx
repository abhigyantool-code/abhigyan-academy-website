'use client'

import {
  IconMessageCircle,
  IconSend,
  IconSparkles,
  IconX,
} from '@tabler/icons-react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'

import { useAuth } from '@/components/auth-provider'
import { db } from '@/lib/firebase'
import { handleFirestoreError, OperationType } from '@/lib/firestore-errors'

const FREE_LIMIT = 5

const SUGGESTED_CHIPS = [
  'Am I eligible for NDA?',
  'What is SSB GD?',
  'Which course after B.Tech?',
  'Merchant Navy salary?',
  'SSB BD vs SSB GD?',
]

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export function ChatWidget() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [limitReached, setLimitReached] = useState(false)
  const [proContact, setProContact] = useState('')
  const [proSubmitted, setProSubmitted] = useState(false)
  const [proError, setProError] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  const userMsgCount = messages.filter((m) => m.role === 'user').length
  const remaining = Math.max(0, FREE_LIMIT - userMsgCount)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading, limitReached])

  async function sendMessage(textToSend: string) {
    const trimmed = textToSend.trim()
    if (!trimmed || loading) return
    if (userMsgCount >= FREE_LIMIT) {
      setLimitReached(true)
      return
    }

    setError('')
    setInput('')
    const nextHistory: ChatMessage[] = [...messages, { role: 'user', content: trimmed }]
    setMessages([...nextHistory, { role: 'assistant', content: '' }])
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextHistory }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        if (response.status === 429 && data.limitReached) {
          setLimitReached(true)
          setMessages(nextHistory)
        } else {
          setError(data.error || 'Could not reach the consultant. Please try again.')
          setMessages(nextHistory)
        }
        return
      }

      if (!response.body) {
        setError('Streaming response unavailable.')
        setMessages(nextHistory)
        return
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        accumulated += decoder.decode(value, { stream: true })
        setMessages([...nextHistory, { role: 'assistant', content: accumulated }])
      }

      if (nextHistory.filter((m) => m.role === 'user').length >= FREE_LIMIT) {
        setLimitReached(true)
      }
    } catch {
      setError('Network error while contacting the consultant.')
      setMessages(nextHistory)
    } finally {
      setLoading(false)
    }
  }

  async function handleProSubmit(e: FormEvent) {
    e.preventDefault()
    const contact = proContact.trim()
    if (contact.length < 5) {
      setProError('Enter your email or 10-digit WhatsApp number.')
      return
    }
    setProError('')
    try {
      await fetch('/api/pro/show-interest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact, note: 'Chat limit reached upsell' }),
      })
      try {
        await addDoc(collection(db, 'proInterest'), {
          contact: contact.slice(0, 254),
          note: 'Chat limit reached upsell',
          createdAt: serverTimestamp(),
        })
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'proInterest')
      }
      setProSubmitted(true)
    } catch {
      setProError('Could not save your request right now. Please try again.')
    }
  }

  return (
    <div className="fixed bottom-20 right-4 z-50 flex flex-col items-end gap-3 md:bottom-5 md:right-5">
      {open ? (
        <div
          role="dialog"
          aria-label="Abhigyan Academy AI Consultant"
          className="flex h-[32rem] max-h-[calc(100vh-8rem)] w-[23rem] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-sm border border-border bg-card shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 border-b border-ink-border bg-ink px-4 py-3 text-ink-foreground">
            <div>
              <h2 className="font-display text-base font-bold uppercase tracking-wider text-ink-foreground">
                Abhigyan Consultant
              </h2>
              <p className="text-xs text-ink-muted">
                {remaining} of {FREE_LIMIT} free messages left
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close consultant chat"
              className="inline-flex size-8 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-primary hover:text-ink-foreground"
            >
              <IconX className="size-4" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex flex-1 flex-col gap-3 overflow-y-auto bg-background/60 p-4"
          >
            {messages.length === 0 ? (
              <div className="flex flex-col gap-4">
                <div className="rounded-sm border border-border bg-card p-4">
                  <p className="font-display text-lg font-bold uppercase tracking-tight text-foreground">
                    Abhigyan Defence Consultant
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Ask me about NDA, CDS, AFCAT, SSB, Agniveer, or Merchant Navy —
                    eligibility, exams, and Guwahati batches.
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground/80">
                    Private coaching desk guidance. Verify final dates on official portals.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Suggested questions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => sendMessage(chip)}
                        className="rounded-sm border border-border bg-card px-3 py-1.5 text-left text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-secondary"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={
                    msg.role === 'user'
                      ? 'ml-8 self-end rounded-sm bg-primary px-3.5 py-2.5 text-sm text-primary-foreground'
                      : 'mr-4 self-start rounded-sm border border-border bg-card px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap text-foreground'
                  }
                >
                  {msg.content || (loading && idx === messages.length - 1 ? 'Thinking…' : '')}
                </div>
              ))
            )}

            {error ? (
              <p
                role="alert"
                className="rounded-sm border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive"
              >
                {error}
              </p>
            ) : null}

            {limitReached ? (
              <div className="rounded-sm border border-accent/70 bg-secondary p-4">
                <div className="flex items-center gap-2 text-primary">
                  <IconSparkles className="size-4 text-maroon" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                    Upgrade to Abhigyan Pro
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Get unlimited consultant chat, batch alerts, and priority ex-army mentorship.
                </p>
                {!user ? (
                  <Link
                    href="/login?next=/check"
                    className="mt-2 inline-block text-xs font-semibold text-maroon underline underline-offset-4"
                  >
                    Sign in to save your progress
                  </Link>
                ) : null}
                {proSubmitted ? (
                  <p className="mt-3 text-xs font-semibold text-primary">
                    Thanks — our counselling desk has noted your interest.
                  </p>
                ) : (
                  <form onSubmit={handleProSubmit} className="mt-3 flex flex-col gap-2">
                    <input
                      type="text"
                      value={proContact}
                      onChange={(e) => setProContact(e.target.value)}
                      placeholder="Email or WhatsApp number"
                      maxLength={254}
                      className="h-9 w-full rounded-sm border border-border bg-card px-3 text-xs text-foreground placeholder:text-muted-foreground"
                    />
                    {proError ? <p className="text-xs text-destructive">{proError}</p> : null}
                    <button
                      type="submit"
                      className="rounded-sm bg-accent px-3 py-2 font-display text-xs font-bold uppercase tracking-wider text-accent-foreground transition-opacity hover:opacity-90"
                    >
                      Request Abhigyan Pro
                    </button>
                  </form>
                )}
              </div>
            ) : null}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
            className="flex items-center gap-2 border-t border-border bg-card p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading || limitReached}
              maxLength={1500}
              placeholder={limitReached ? 'Free limit reached' : 'Ask about NDA, CDS, AFCAT...'}
              className="h-10 flex-1 rounded-sm border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading || limitReached || !input.trim()}
              aria-label="Send message"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground transition-colors hover:bg-ink disabled:opacity-40"
            >
              <IconSend className="size-4" />
            </button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close AI consultant' : 'Open AI consultant'}
        className="inline-flex h-12 items-center gap-2 rounded-sm border border-accent/60 bg-ink px-4 font-display text-sm font-bold uppercase tracking-wider text-ink-foreground shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary md:h-13 md:px-5"
      >
        <IconMessageCircle className="size-5 text-accent" aria-hidden="true" />
        <span className="whitespace-nowrap">{open ? 'Close Chat' : 'Ask Consultant'}</span>
      </button>
    </div>
  )
}
