'use client'

import type { GameType } from '@/lib/supabase/types'
import { rankBadge } from '@/lib/game/tallies'
import { useLeaderboard } from '@/hooks/useLeaderboard'
import { LoadMoreButton } from '@/components/ui/LoadMoreButton'

/** Standings for a game (§2.7): the top three teams, then more on request. */
export function Leaderboard({ game }: { game: GameType }) {
  const { rows, isPending, hasMore, isLoadingMore, loadMore } = useLeaderboard(game)

  if (isPending) {
    return <p className="text-sm text-muted">Loading leaderboard…</p>
  }

  if (!rows || rows.length === 0) {
    return (
      <p className="text-sm text-muted">
        No teams saved yet. Add teams above to start a leaderboard.
      </p>
    )
  }

  return (
    <div className="space-y-3">
      <ul className="space-y-2">
        {rows.map((row, index) => (
          <li
            key={row.id}
            className="flex items-center gap-3 rounded-lg border border-border bg-bg px-3 py-2"
          >
            <span className="w-6 text-center text-base" aria-hidden="true">
              {rankBadge(index)}
            </span>
            <span className="flex-1 truncate text-sm font-semibold text-fg">
              {row.name}
            </span>
            <span className="numerals text-sm text-muted">
              <span className="font-bold text-fg">{row.star_wins}</span> stars
            </span>
            <span className="numerals text-sm text-muted">
              <span className="font-bold text-fg">{row.point_wins}</span> pts
            </span>
            <span className="numerals text-sm text-muted">
              <span className="font-bold text-fg">{row.rounds_won}</span> rnds
            </span>
          </li>
        ))}
      </ul>

      {hasMore && <LoadMoreButton isLoading={isLoadingMore} onClick={loadMore} />}
    </div>
  )
}
