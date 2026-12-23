'use client'

import type { GameType } from '@/lib/supabase/types'
import { sumTotals } from '@/lib/game/scoring'
import { formatScore } from '@/lib/format'
import { FIRST_PAGE_SIZE } from '@/lib/paging'
import { TEAM_STYLES } from '@/lib/teamStyles'
import { teamNameById, useTeams } from '@/hooks/useTeams'
import { useMatchHistory, type MatchHistoryEntry } from '@/hooks/useMatchHistory'
import { LoadMoreButton } from '@/components/ui/LoadMoreButton'
import { SetupSection } from './SetupSection'

/**
 * Archived matches for a game (§2.8). With `onSeeAll` it is the short "Recent"
 * list; without, it is the full history with more on request. Either way it
 * disappears entirely once matches are known to be empty, per spec, rather
 * than showing empty-state copy.
 */
export function MatchHistory({
  game,
  onSeeAll,
}: {
  game: GameType
  onSeeAll?: () => void
}) {
  const { rows, isPending, hasMore, isLoadingMore, loadMore } =
    useMatchHistory(game)
  const { data: teams } = useTeams(game)

  if (isPending) return null
  if (!rows || rows.length === 0) return null

  const teamName = (id: string) => teamNameById(teams, id)
  // The query is shared with the full list, which may have loaded further.
  const matches = onSeeAll ? rows.slice(0, FIRST_PAGE_SIZE) : rows

  return (
    <SetupSection
      title={onSeeAll ? 'Recent' : 'History'}
      action={
        onSeeAll && (
          <button
            type="button"
            onClick={onSeeAll}
            className="min-h-11 px-1 font-semibold text-muted hover:text-fg"
          >
            See all
          </button>
        )
      }
    >
      <div className="space-y-2">
        <ul className="card divide-y divide-border">
          {matches.map((match) => (
            <HistoryRow key={match.id} match={match} teamName={teamName} />
          ))}
        </ul>

        {!onSeeAll && hasMore && (
          <LoadMoreButton isLoading={isLoadingMore} onClick={loadMore} />
        )}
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
  const team1Won = match.winner_team_id === match.team1_id
  const winnerName = match.winner_team_id ? teamName(match.winner_team_id) : '—'
  const loserName = teamName(team1Won ? match.team2_id : match.team1_id)
  const date = match.finished_at
    ? new Date(match.finished_at).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      })
    : ''

  const totals = sumTotals(match.rounds)
  const [winnerScore, loserScore] = team1Won
    ? [totals.team1, totals.team2]
    : [totals.team2, totals.team1]
  const roundCount = match.rounds.length

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-lg font-semibold ${TEAM_STYLES[team1Won ? 'team1' : 'team2'].text}`}
        >
          {winnerName} won
        </p>
        <p className="truncate text-sm text-muted">
          vs {loserName} · {date} · {roundCount} round
          {roundCount === 1 ? '' : 's'}
        </p>
      </div>
      <p className="numerals shrink-0 text-2xl font-bold text-fg">
        {formatScore(winnerScore)} : {formatScore(loserScore)}
      </p>
    </li>
  )
}
