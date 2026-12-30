import { Suspense } from 'react'

import { FeatureShell } from '@/components/platform/feature-shell'
import { LoginClient } from '@/components/platform/login-client'

export default function LoginPage() {
  return (
    <FeatureShell>
      <Suspense
        fallback={
          <div className="mx-auto max-w-md px-5 py-16 text-sm text-muted-foreground">
            Loading sign-in…
          </div>
        }
      >
        <LoginClient />
      </Suspense>
    </FeatureShell>
  )
}
