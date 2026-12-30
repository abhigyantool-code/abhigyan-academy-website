import type { Metadata } from 'next'

import { EligibilityChecker } from '@/components/platform/eligibility-checker'
import { FeatureShell } from '@/components/platform/feature-shell'

export const metadata: Metadata = {
  title: 'Check Eligibility | Abhigyan Academy',
  description:
    'Check your defence career eligibility across NDA, CDS, AFCAT, SSB GD, SSB BD, Agniveer, and Merchant Navy with Abhigyan Academy.',
}

export default function CheckPage() {
  return (
    <FeatureShell>
      <EligibilityChecker />
    </FeatureShell>
  )
}
