'use client'

import Link from 'next/link'
import { GAME_CONFIGS } from '@/lib/game/config'
import type { GameType } from '@/lib/supabase/types'
import { useMatchSummary } from '@/hooks/useMatchSummary'
import { vibrate } from '@/lib/haptics'
import { Icon } from '@/components/ui/Icon'
import { LegacyDataOffer } from '@/components/shell/LegacyDataOffer'
import { GameArt } from './GameArt'

const GAME_ORDER: GameType[] = ['cards', 'domino']

/**
 * The app's front door: one tile per game and the way into preferences. A
 * running match shows on its game's tile, so it can be found without opening
 * each game in turn.
 */
export function HomeScreen() {
  return (
    <main className="page-enter mx-auto flex w-full max-w-xl flex-1 flex-col gap-3.5 px-5 pt-[max(2rem,env(safe-area-inset-top))] pb-6">
      <LegacyDataOffer />

      <div className="mb-2">
        <h1 className="font-display text-5xl font-extrabold text-fg">
          Score Keeper
        </h1>
        <p className="text-muted">What are we playing?</p>
      </div>

      {GAME_ORDER.map((game) => (
        <GameTile key={game} game={game} />
      ))}

      <Link
        href="/preferences"
        onClick={() => vibrate('selection')}
        className="pressable flex min-h-20 items-center gap-4 rounded-3xl border border-border bg-surface px-5 hover:bg-raise"
      >
        <Icon name="preferences" className="size-6" />
        <span className="flex-1">
          <span className="block text-lg font-bold text-fg">Preferences</span>
          <span className="block text-sm text-muted">Look, backup and account</span>
        </span>
        <Icon name="chevron" className="size-5 text-muted" />
      </Link>
    </main>
  )
}

function GameTile({ game }: { game: GameType }) {
  const config = GAME_CONFIGS[game]
  const { match, team1Name, team2Name, totals } = useMatchSummary(game)

  return (
    <Link
      href={`/${game}`}
      onClick={() => vibrate('selection')}
      className="pressable flex min-h-48 flex-1 flex-col justify-between gap-4 rounded-3xl border border-border bg-surface p-5 hover:bg-raise"
    >
      <span className="flex items-start justify-between gap-3">
        <GameArt game={game} />
        {match && (
          <span className="flex items-center gap-2 rounded-full bg-raise px-3 py-1.5 text-sm font-bold text-fg">
            <span aria-hidden="true" className="size-2 rounded-full bg-fg" />
            Match running
          </span>
        )}
      </span>
      <span className="block">
        <span className="block font-display text-5xl leading-none font-extrabold text-fg">
          {config.label}
        </span>
        <span className="mt-1 block text-muted">
          {match
            ? `${team1Name} ${totals.team1} · ${team2Name} ${totals.team2}`
            : config.tagline}
        </span>
      </span>
    </Link>
  )
}
