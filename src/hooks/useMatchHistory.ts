'use client'

import { createClient } from '@/lib/supabase/client'
import type { GameType } from '@/lib/supabase/types'
import type { Match } from '@/hooks/useMatch'
import type { ScorableRound } from '@/lib/game/scoring'
import { usePagedRows } from './usePagedRows'

export const matchHistoryKey = (game: GameType) => ['history', game] as const

/**
 * A history entry needs its rounds to derive totals, margin and round count
 * (§2.8) — the match row alone only carries the winner id.
 */
export interface MatchHistoryEntry extends Match {
  rounds: ScorableRound[]
}

/** Archived matches for a game (§2.8), newest first, with their rounds embedded. */
export function useMatchHistory(game: GameType) {
  return usePagedRows(matchHistoryKey(game), async (from, to): Promise<MatchHistoryEntry[]> => {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('matches')
      .select('*, rounds(t1_points, t2_points)')
      .eq('game', game)
      .eq('status', 'finished')
      .order('finished_at', { ascending: false })
      .order('id')
      .range(from, to)

    if (error) throw error
    return data as MatchHistoryEntry[]
  })
}
