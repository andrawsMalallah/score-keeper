'use client'

import { useHasSession } from '@/hooks/useCodeAuth'
import { CodeAuthScreen } from './CodeAuthScreen'
import { LoadingScreen } from './LoadingScreen'

/**
 * Gates the entire app behind a code account. Sits inside QueryProvider at
 * the root layout, above every route — by the time one renders, a session is
 * guaranteed to exist, so no screen needs its own gating check.
 */
export function AuthGate({ children }: { children: React.ReactNode }) {
  const { data: hasSession, isPending } = useHasSession()

  if (isPending) return <LoadingScreen />
  if (!hasSession) return <CodeAuthScreen />

  return <>{children}</>
}
