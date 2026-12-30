import { FeatureShell } from '@/components/platform/feature-shell'
import { SavedCourses } from '@/components/platform/saved-courses'

export const metadata = {
  title: 'Saved Defence Entries | Abhigyan Academy',
  description: 'Review your bookmarked defence and maritime exam entries and compare them side by side.',
}

export default function SavedPage() {
  return (
    <FeatureShell>
      <SavedCourses />
    </FeatureShell>
  )
}
