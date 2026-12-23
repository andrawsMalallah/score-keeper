'use client'

import type { GameType } from '@/lib/supabase/types'
import { sumTotals } from '@/lib/game/scoring'
import { useActiveMatch } from './useMatch'
import { useRounds } from './useRounds'
import { teamNameById, useTeams } from './useTeams'

/** A game's live match as a glance: who is playing and the running totals. */
export function useMatchSummary(game: GameType) {
  const { data: match, isPending } = useActiveMatch(game)
  const { data: rounds } = useRounds(match?.id)
  const { data: teams } = useTeams(game)

  return {
    match,
    isPending,
    team1Name: teamNameById(teams, match?.team1_id),
    team2Name: teamNameById(teams, match?.team2_id),
    totals: sumTotals(rounds ?? []),
  }
}
