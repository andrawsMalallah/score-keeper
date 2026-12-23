'use client'

import { useQuery } from '@tanstack/react-query'
import { formatRecord } from '@/lib/format'
import { createClient } from '@/lib/supabase/client'
import type { GameType, LeaderboardRow } from '@/lib/supabase/types'
import { usePagedRows } from './usePagedRows'

/** Prefix of every leaderboard query, for when the game is not known. */
export const allLeaderboardsKey = ['leaderboard'] as const

export const leaderboardKey = (game: GameType) =>
  [...allLeaderboardsKey, game] as const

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

/**
 * Each team's Stars and Points as one line, for labelling team lists; undefined
 * until loaded. Keyed under the leaderboard so whatever refreshes the standings
 * refreshes these too.
 */
export function useTeamRecordLabel(game: GameType) {
  const { data } = useQuery({
    queryKey: [...leaderboardKey(game), 'records'],
    queryFn: async (): Promise<Pick<LeaderboardRow, 'id' | 'star_wins' | 'point_wins'>[]> => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('leaderboard')
        .select('id, star_wins, point_wins')
        .eq('game', game)

      if (error) throw error
      return data
    },
  })

  return (teamId: string | null): string | undefined => {
    const row = data?.find((record) => record.id === teamId)
    return row && formatRecord(row.star_wins, row.point_wins)
  }
}
