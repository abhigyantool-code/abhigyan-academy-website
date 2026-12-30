import type { Metadata } from 'next'

import { FeatureShell } from '@/components/platform/feature-shell'
import { NotificationsView } from '@/components/platform/notifications-view'

export const metadata: Metadata = {
  title: 'Exam Notifications & Alerts | Abhigyan Academy',
  description: 'Track NDA, CDS, AFCAT, Agniveer rally, and Merchant Navy IMU-CET notification cycles.',
}

export default function NotificationsPage() {
  return (
    <FeatureShell>
      <NotificationsView />
    </FeatureShell>
  )
}
