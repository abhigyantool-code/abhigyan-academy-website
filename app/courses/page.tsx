import { Suspense } from 'react'

import { CoursesBrowser } from '@/components/platform/courses-browser'
import { FeatureShell } from '@/components/platform/feature-shell'

export default function CoursesPage() {
  return (
    <FeatureShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-5 py-16 text-sm text-muted-foreground md:px-8">
            Loading courses...
          </div>
        }
      >
        <CoursesBrowser />
      </Suspense>
    </FeatureShell>
  )
}
