import { FeatureShell } from '@/components/platform/feature-shell'
import { ProgressTracker } from '@/components/platform/progress-tracker'

export const metadata = {
  title: 'Preparation Progress Tracker | Abhigyan Academy',
  description: 'Track your defence exam milestones across NDA, CDS, AFCAT, Agniveer, and Merchant Navy.',
}

export default function ProgressPage() {
  return (
    <FeatureShell>
      <ProgressTracker />
    </FeatureShell>
  )
}
