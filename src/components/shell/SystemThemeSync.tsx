'use client'

import { useEffect } from 'react'
import { useUiStore } from '@/stores/ui'

/**
 * Tracks the OS setting so the app follows it live, until the user picks a
 * theme. Mounted at the root because the theme switch only exists on the
 * preferences screen.
 */
export function SystemThemeSync() {
  const syncSystemTheme = useUiStore((state) => state.syncSystemTheme)

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event: MediaQueryListEvent) =>
      syncSystemTheme(event.matches ? 'dark' : 'light')

    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [syncSystemTheme])

  return null
}
