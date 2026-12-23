'use client'

import type { Round } from '@/hooks/useRounds'
import { formatScore } from '@/lib/format'
import { Icon } from '@/components/ui/Icon'

/** The column layout the header and every round share. */
export const ROUND_COLUMNS = 'grid grid-cols-[2.5rem_1fr_1fr_1.25rem] items-center text-center'

/** One round on the sheet. The whole row is the way into editing it. */
export function RoundRow({
  round,
  index,
  team1Name,
  team2Name,
  onOpen,
}: {
  round: Round
  index: number
  team1Name: string
  team2Name: string
  onOpen: () => void
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Round ${index + 1}: ${team1Name} ${round.t1_points}, ${team2Name} ${round.t2_points}${round.note ? ', has a note' : ''}. Edit`}
        className={`numerals min-h-12 w-full text-[1.625rem] font-semibold text-fg ${ROUND_COLUMNS}`}
      >
        <span className="text-left text-lg text-muted">{index + 1}</span>
        <span>{formatScore(round.t1_points)}</span>
        <span>{formatScore(round.t2_points)}</span>
        <span className="text-muted">
          {round.note && <Icon name="note" className="size-4" />}
        </span>
      </button>
    </li>
  )
}
