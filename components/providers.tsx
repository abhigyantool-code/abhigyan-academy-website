'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { AnalyticsTracker } from '@/components/analytics-tracker'
import { AuthProvider } from '@/components/auth-provider'
import { AppErrorBoundary } from '@/components/error-boundary'

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  )

  return (
    <AppErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <MotionConfig reducedMotion="user">
          <AuthProvider>
            <AnalyticsTracker />
            {children}
          </AuthProvider>
        </MotionConfig>
      </QueryClientProvider>
    </AppErrorBoundary>
  )
}
