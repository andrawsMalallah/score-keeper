'use client'

import { useSyncExternalStore } from 'react'
import { useUiStore } from '@/stores/ui'
import { vibrate } from '@/lib/haptics'
import { Icon } from '@/components/ui/Icon'

/**
 * Reports false on the server and true after mount. The server cannot know
 * which theme the blocking script picked, so rendering the real switch state
 * during SSR would be a hydration mismatch.
 */
function useHasMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
}

/** The dark mode row: a sliding switch with a moon or a sun on its thumb. */
export function ThemeSwitch() {
  const hasMounted = useHasMounted()
  const theme = useUiStore((state) => state.theme)
  const toggleTheme = useUiStore((state) => state.toggleTheme)
  const isDark = !hasMounted || theme === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={() => {
        vibrate('selection')
        toggleTheme()
      }}
      className="flex min-h-16 w-full items-center gap-4 px-4 text-left text-lg font-semibold text-fg"
    >
      <Icon name={isDark ? 'moon' : 'sun'} className="size-6" />
      <span className="flex-1">Dark mode</span>
      <span
        aria-hidden="true"
        className={`flex h-8 w-14 items-center rounded-full border border-border p-0.5 transition-colors duration-200 ${isDark ? 'bg-team1' : 'bg-raise'}`}
      >
        <span
          className={`size-6.5 rounded-full bg-white shadow-[0_2px_6px_rgb(0_0_0/0.35)] transition-transform duration-200 ease-out ${isDark ? 'translate-x-6' : 'translate-x-0'}`}
        />
      </span>
    </button>
  )
}
