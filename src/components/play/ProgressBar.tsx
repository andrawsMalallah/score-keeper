'use client'

import type { GameConfig } from '@/lib/game/config'
import {
  leadingSlot,
  margin,
  momentumPercent,
  pointsNeeded,
  targetPercent,
  type Totals,
} from '@/lib/game/scoring'
import { TEAM_STYLES } from '@/lib/teamStyles'

/**
 * The thin two-tone strip under the team blocks (§6.4): team1's colour from the
 * left, team2's from the right, meeting at the momentum point — a tug-of-war
 * rope rather than a progress bar.
 *
 * Which measure it shows is config-driven: cards has no target, so it shows
 * relative momentum; domino shows progress toward the target.
 */
export function ProgressBar({
  totals,
  config,
  target,
}: {
  totals: Totals
  config: GameConfig
  target: number | null
}) {
  const percent =
    config.usesTarget && target
      ? targetPercent(totals, target)
      : momentumPercent(totals, config)

  const label =
    config.usesTarget && target
      ? `Progress to ${target}: ${Math.round(percent)}%`
      : `Momentum: ${Math.round(percent)}% toward team one`

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="relative h-2 w-full overflow-hidden rounded-full bg-team2"
    >
      <div
        className="h-full bg-team1 transition-[width] duration-500 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}

/**
 * The one-line verdict under the bar. Cards reports who leads and by how much;
 * domino reports how far each team still is from the target.
 */
export function TotalsFooter({
  totals,
  config,
  target,
  team1Name,
  team2Name,
}: {
  totals: Totals
  config: GameConfig
  target: number | null
  team1Name: string
  team2Name: string
}) {
  const leader = leadingSlot(totals, config)

  if (config.usesTarget && target) {
    return (
      // Announced politely so a screen reader hears the score change without
      // interrupting whatever it is currently reading.
      <div aria-live="polite" className="grid grid-cols-2 gap-1">
        <NeedsCell name={team1Name} needed={pointsNeeded(totals.team1, target)} />
        <NeedsCell name={team2Name} needed={pointsNeeded(totals.team2, target)} />
      </div>
    )
  }

  return (
    <p aria-live="polite" className="rounded-xl bg-raise px-3 py-2.5 text-center text-fg">
      {leader === null ? (
        'Scores are tied'
      ) : (
        <>
          <span className={`font-bold ${TEAM_STYLES[leader].text}`}>
            {leader === 'team1' ? team1Name : team2Name}
          </span>{' '}
          leads by <span className="numerals text-xl font-bold">{margin(totals)}</span>
        </>
      )}
    </p>
  )
}

function NeedsCell({ name, needed }: { name: string; needed: number }) {
  return (
    <p className="min-w-0 break-words rounded-xl bg-raise px-3 py-2.5 text-center text-fg">
      {needed === 0 ? (
        <span className="font-bold">{name} reached the target</span>
      ) : (
        <>
          {name} needs <span className="numerals text-xl font-bold">{needed}</span>
        </>
      )}
    </p>
  )
}
