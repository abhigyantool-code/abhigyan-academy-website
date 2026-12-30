import { DashboardView } from '@/components/platform/dashboard-view'
import { FeatureShell } from '@/components/platform/feature-shell'

export const metadata = {
  title: 'Student Dashboard | Abhigyan Academy',
  description: 'Review your latest defence eligibility matches, saved entries, and preparation milestones.',
}

export default function DashboardPage() {
  return (
    <FeatureShell>
      <DashboardView />
    </FeatureShell>
  )
}
