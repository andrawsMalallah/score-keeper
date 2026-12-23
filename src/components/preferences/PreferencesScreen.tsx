'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSignOut } from '@/hooks/useCodeAuth'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { PageHeader } from '@/components/ui/PageHeader'
import { ImportExport } from '@/components/shell/ImportExport'
import { ViewCodeDialog } from '@/components/shell/ViewCodeDialog'
import { PreferenceGroup, PreferenceRow } from './PreferenceRow'
import { ThemeSwitch } from './ThemeSwitch'

/** Everything that is about the app or the account rather than a game. */
export function PreferencesScreen() {
  const router = useRouter()
  const signOut = useSignOut()
  const [viewCodeOpen, setViewCodeOpen] = useState(false)
  const [confirmSignOut, setConfirmSignOut] = useState(false)

  return (
    <div className="page-enter flex flex-1 flex-col">
      <PageHeader title="Preferences" backHref="/" backLabel="Back to home" />

      <main className="mx-auto w-full max-w-xl space-y-6 px-5 pt-2 pb-6">
        <PreferenceGroup title="Look">
          <ThemeSwitch />
        </PreferenceGroup>

        <PreferenceGroup title="Your data">
          <ImportExport />
        </PreferenceGroup>

        <PreferenceGroup title="Account">
          <PreferenceRow
            icon="key"
            label="Show my code"
            onClick={() => setViewCodeOpen(true)}
          />
          <PreferenceRow
            icon="signOut"
            label="Sign out"
            destructive
            onClick={() => setConfirmSignOut(true)}
          />
        </PreferenceGroup>
      </main>

      <ViewCodeDialog open={viewCodeOpen} onClose={() => setViewCodeOpen(false)} />

      <ConfirmDialog
        open={confirmSignOut}
        title="Sign out of this code?"
        body="You'll need to re-enter it to get back in on this device."
        confirmLabel="Sign out"
        destructive
        onCancel={() => setConfirmSignOut(false)}
        onConfirm={() => {
          setConfirmSignOut(false)
          signOut.mutate()
          // So the next sign-in starts at home rather than back on this screen.
          router.replace('/')
        }}
      />
    </div>
  )
}
