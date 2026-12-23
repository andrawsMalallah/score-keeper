'use client'

import type { GameType } from '@/lib/supabase/types'
import { readTally } from '@/lib/game/tallies'
import { useAllPairTallies } from '@/hooks/usePairTally'
import { teamNameById, useTeams } from '@/hooks/useTeams'
import { LoadMoreButton } from '@/components/ui/LoadMoreButton'

/**
 * Stars/Points for team pairs that have played (§2.6), the three highest first
 * and more on request, so standings between two teams can be checked from the
 * setup screen without starting a match to see PairTallyRail. A pair that has
 * never played has no meaningful score to show and is not listed.
 */
export function PairTallies({ game }: { game: GameType }) {
  const {
    rows,
    isPending: talliesPending,
    isError,
    hasMore,
    isLoadingMore,
    loadMore,
  } = useAllPairTallies(game)
  const { data: teams, isPending: teamsPending } = useTeams(game)

  if (talliesPending || teamsPending) {
    return <div className="skeleton h-44" />
  }

  // Said outright: an empty list here would read as "nobody has played yet".
  if (isError && !rows) {
    return <p className="text-muted">Could not load team pairs.</p>
  }

  if (!rows || rows.length === 0) {
    return (
      <p className="text-muted">
        No matches played yet. Standings between two teams appear here once a
        match is declared.
      </p>
    )
  }

  return (
    <div className="space-y-2">
      <ul className="card divide-y divide-border">
        {rows.map((tally) => {
          const lowName = teamNameById(teams, tally.low_team_id)
          const highName = teamNameById(teams, tally.high_team_id)
          const lowScores = readTally(tally, tally.low_team_id)
          const highScores = readTally(tally, tally.high_team_id)

          return (
            <li key={tally.id} className="px-4 py-3">
              <p className="truncate font-semibold text-fg">
                {lowName} <span className="text-muted">vs</span> {highName}
              </p>
              <div className="mt-2 grid grid-cols-2 divide-x divide-border">
                <PairSide name={lowName} scores={lowScores} />
                <PairSide name={highName} scores={highScores} />
              </div>
            </li>
          )
        })}
      </ul>

      {hasMore && <LoadMoreButton isLoading={isLoadingMore} onClick={loadMore} />}
    </div>
  )
}

function PairSide({
  name,
  scores,
}: {
  name: string
  scores: { stars: number; points: number }
}) {
  return (
    <div className="px-3 text-center first:pl-0 last:pr-0">
      <p className="truncate text-sm text-muted">{name}</p>
      <div className="mt-1 flex items-baseline justify-center gap-3">
        <span>
          <span className="numerals text-3xl leading-none font-bold text-fg">
            {scores.stars}
          </span>{' '}
          <span className="text-xs text-muted">
            stars
          </span>
        </span>
        <span>
          <span className="numerals text-xl leading-none font-semibold text-fg">
            {scores.points}
          </span>{' '}
          <span className="text-xs text-muted">
            pts
          </span>
        </span>
      </div>
    </div>
  )
}
