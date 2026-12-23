'use client'

import { useRef, useState } from 'react'
import { useExportBackup, useImportBackup } from '@/hooks/useBackup'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { PreferenceRow } from '@/components/preferences/PreferenceRow'

/** The export and import rows on the preferences screen (§2.1). */
export function ImportExport() {
  const exportBackup = useExportBackup()
  const importBackup = useImportBackup()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [pendingFile, setPendingFile] = useState<File | null>(null)

  return (
    <>
      <PreferenceRow
        icon="export"
        label="Export a backup"
        disabled={exportBackup.isPending}
        onClick={() => exportBackup.mutate()}
      />
      <PreferenceRow
        icon="import"
        label="Import a backup"
        onClick={() => fileInputRef.current?.click()}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        aria-label="Backup file"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (file) setPendingFile(file)
        }}
      />

      <ConfirmDialog
        open={pendingFile !== null}
        title="Import backup?"
        body="This replaces all teams, matches, tallies and settings for both games with the contents of this file. This cannot be undone."
        confirmLabel="Import"
        destructive
        onCancel={() => setPendingFile(null)}
        onConfirm={() => {
          if (!pendingFile) return
          const file = pendingFile
          setPendingFile(null)
          importBackup.mutate(file, {
            onSuccess: () => {
              // A full reload is simplest and matches the old app: every
              // query cache and screen needs to reflect entirely new ids after
              // a wholesale data replacement.
              window.location.reload()
            },
          })
        }}
      />
    </>
  )
}
