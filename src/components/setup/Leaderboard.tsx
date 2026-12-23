'use client'

import type { GameType } from '@/lib/supabase/types'
import { rankBadge } from '@/lib/game/tallies'
import { useLeaderboard } from '@/hooks/useLeaderboard'
import { LoadMoreButton } from '@/components/ui/LoadMoreButton'

/** Standings for a game (§2.7): the top three teams, then more on request. */
export function Leaderboard({ game }: { game: GameType }) {
  const { rows, isPending, hasMore, isLoadingMore, loadMore } = useLeaderboard(game)

  if (isPending) return <div className="skeleton h-44" />

  if (!rows || rows.length === 0) {
    return (
      <p className="text-muted">
        No teams yet. Add teams to start a leaderboard.
      </p>
    )
  }

  return (
    <div className="space-y-2">
      <ul className="card divide-y divide-border">
        {rows.map((row, index) => (
          <li key={row.id} className="flex min-h-16 items-center gap-3 px-3">
            <span className="numerals w-8 text-center text-2xl font-bold text-muted" aria-hidden="true">
              {rankBadge(index)}
            </span>
            <span className="min-w-0 flex-1 truncate text-lg font-semibold text-fg">
              {row.name}
            </span>
            <Figure value={row.star_wins} label="stars" />
            <Figure value={row.point_wins} label="pts" />
            <Figure value={row.rounds_won} label="rounds" />
          </li>
        ))}
      </ul>

      {hasMore && <LoadMoreButton isLoading={isLoadingMore} onClick={loadMore} />}
    </div>
  )
}

function Figure({ value, label }: { value: number; label: string }) {
  return (
    <span className="w-11 shrink-0 text-center">
      <span className="numerals block text-2xl leading-none font-bold text-fg">
        {value}
      </span>
      <span className="text-xs text-muted">{label}</span>
    </span>
  )
}
