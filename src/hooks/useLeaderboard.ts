'use client'

import { createClient } from '@/lib/supabase/client'
import type { GameType, LeaderboardRow } from '@/lib/supabase/types'
import { usePagedRows } from './usePagedRows'

export const leaderboardKey = (game: GameType) => ['leaderboard', game] as const

/**
 * Per-team Stars/Points/Rounds totals for a game, best first (§2.7). The
 * database does the sorting, so a page holds the right teams; id breaks ties
 * so that equal teams cannot swap places between two pages.
 */
export function useLeaderboard(game: GameType) {
  return usePagedRows(leaderboardKey(game), async (from, to): Promise<LeaderboardRow[]> => {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('leaderboard')
      .select('*')
      .eq('game', game)
      .order('star_wins', { ascending: false })
      .order('point_wins', { ascending: false })
      .order('rounds_won', { ascending: false })
      .order('id')
      .range(from, to)

    if (error) throw error
    return data
  })
}
