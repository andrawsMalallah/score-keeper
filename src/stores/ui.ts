import { create } from 'zustand'
import { THEME_STORAGE_KEY } from '@/components/shell/ThemeScript'
import type { GameType } from '@/lib/supabase/types'

export type Theme = 'light' | 'dark'

/** The team staged in each of a match's two positions. */
type TeamPair = [string | null, string | null]

/**
 * The one UI store, per REBUILD.md §3.1: state that belongs to the browser
 * session rather than the server. Anything that outlives a reload or needs to
 * sync across devices is server state and belongs in TanStack Query instead.
 */
interface UiState {
  theme: Theme
  /** True until the user picks a theme, so we keep following the OS setting. */
  followsSystem: boolean
  /** Flips light and dark, and stops following the OS. */
  toggleTheme: () => void
  /** Applies an OS theme change; ignored once the user has chosen explicitly. */
  syncSystemTheme: (theme: Theme) => void

  /**
   * Team ids staged into the two slots before a match starts, kept per game so
   * switching tabs does not disturb the other game's setup.
   *
   * Deliberately not persisted: these are a staging choice that becomes real
   * only when "Start match" writes the match row, which is the point at which
   * the selection stops being disposable.
   */
  slots: Record<GameType, TeamPair>
  /** Puts a team in one position; the picker stops a team taking both. */
  setSlot: (game: GameType, index: 0 | 1, teamId: string) => void
  /** Drops a team from any slot it holds — used after a delete. */
  removeTeamFromSlots: (teamId: string) => void
}

/**
 * Reads the theme the blocking script already resolved, so the store starts in
 * agreement with the DOM instead of causing a hydration mismatch.
 */
function initialTheme(): { theme: Theme; followsSystem: boolean } {
  if (typeof document === 'undefined') {
    // Server render: the script has not run yet. Dark is the design's primary
    // theme, and the attribute is corrected before paint on the client.
    return { theme: 'dark', followsSystem: true }
  }

  const stored = localStorage.getItem(THEME_STORAGE_KEY)
  const attribute = document.documentElement.getAttribute('data-theme')
  return {
    theme: attribute === 'light' ? 'light' : 'dark',
    followsSystem: stored !== 'light' && stored !== 'dark',
  }
}

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme)
}

export const useUiStore = create<UiState>((set, get) => ({
  ...initialTheme(),

  toggleTheme: () => {
    const theme = get().theme === 'dark' ? 'light' : 'dark'
    applyTheme(theme)
    localStorage.setItem(THEME_STORAGE_KEY, theme)
    set({ theme, followsSystem: false })
  },

  syncSystemTheme: (theme) => {
    if (!get().followsSystem) return
    applyTheme(theme)
    set({ theme })
  },

  slots: { cards: [null, null], domino: [null, null] },

  setSlot: (game, index, teamId) => {
    set((state) => {
      const next: TeamPair = [...state.slots[game]]
      next[index] = teamId
      return { slots: { ...state.slots, [game]: next } }
    })
  },

  removeTeamFromSlots: (teamId) => {
    const drop = ([first, second]: TeamPair): TeamPair => [
      first === teamId ? null : first,
      second === teamId ? null : second,
    ]
    set(({ slots }) => ({
      slots: { cards: drop(slots.cards), domino: drop(slots.domino) },
    }))
  },
}))
