import type { Metadata } from 'next'
import { Suspense } from 'react'

import { CompareView } from '@/components/platform/compare-view'
import { FeatureShell } from '@/components/platform/feature-shell'

export const metadata: Metadata = {
  title: 'Compare Defence Entries | Abhigyan Academy',
  description: 'Compare NDA, CDS, AFCAT, SSB GD, SSB BD, Agniveer, and Merchant Navy side by side.',
}

export default function ComparePage() {
  return (
    <FeatureShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-5 py-16 text-sm text-muted-foreground md:px-8">
            Loading comparison…
          </div>
        }
      >
        <CompareView />
      </Suspense>
    </FeatureShell>
  )
}
