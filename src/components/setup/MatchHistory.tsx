'use client'

import type { GameType } from '@/lib/supabase/types'
import { margin, sumTotals } from '@/lib/game/scoring'
import { useTeams } from '@/hooks/useTeams'
import { useMatchHistory, type MatchHistoryEntry } from '@/hooks/useMatchHistory'
import { LoadMoreButton } from '@/components/ui/LoadMoreButton'
import { SetupSection } from './SetupSection'

/**
 * Archived matches for a game (§2.8): the three newest, more on request.
 * Renders its own card and disappears entirely once matches are known to be
 * empty — the other setup sections always show their card, but history's
 * card is hidden per spec rather than showing empty-state copy.
 */
export function MatchHistory({ game }: { game: GameType }) {
  const { rows: matches, isPending, hasMore, isLoadingMore, loadMore } =
    useMatchHistory(game)
  const { data: teams } = useTeams(game)

  if (isPending) return null
  if (!matches || matches.length === 0) return null

  const teamName = (id: string) =>
    teams?.find((team) => team.id === id)?.name ?? '—'

  return (
    <SetupSection title="History">
      <div className="space-y-3">
        <ul className="space-y-2">
          {matches.map((match) => (
            <HistoryRow key={match.id} match={match} teamName={teamName} />
          ))}
        </ul>

        {hasMore && <LoadMoreButton isLoading={isLoadingMore} onClick={loadMore} />}
      </div>
    </SetupSection>
  )
}

function HistoryRow({
  match,
  teamName,
}: {
  match: MatchHistoryEntry
  teamName: (id: string) => string
}) {
  const winnerName = match.winner_team_id ? teamName(match.winner_team_id) : '—'
  const date = match.finished_at
    ? new Date(match.finished_at).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      })
    : ''

  const totals = sumTotals(match.rounds)
  const roundCount = match.rounds.length

  return (
    <li className="rounded-lg border border-border bg-bg px-3 py-2">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-sm font-semibold text-fg">
          🏆 {winnerName}
        </span>
        <span className="text-xs text-muted">{date}</span>
      </div>
      <div className="mt-1 flex items-center justify-between gap-2 text-xs text-muted">
        <span className="numerals">
          <span className={match.winner_team_id === match.team1_id ? 'font-bold text-fg' : ''}>
            {totals.team1}
          </span>
          {' — '}
          <span className={match.winner_team_id === match.team2_id ? 'font-bold text-fg' : ''}>
            {totals.team2}
          </span>
        </span>
        <span>
          Margin {margin(totals)} · {roundCount} round
          {roundCount === 1 ? '' : 's'}
        </span>
      </div>
    </li>
  )
}
