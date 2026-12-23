'use client'

import { useState } from 'react'
import type { GameType } from '@/lib/supabase/types'
import { useUiStore } from '@/stores/ui'
import { useTeams } from '@/hooks/useTeams'
import { useTeamRecordLabel } from '@/hooks/useLeaderboard'
import { vibrate } from '@/lib/haptics'
import { TEAM_STYLES } from '@/lib/teamStyles'
import { Icon } from '@/components/ui/Icon'
import { TeamPicker } from './TeamPicker'

/**
 * The two team positions of a new match. Both start empty; pressing one opens
 * the team list, and picking a team closes it.
 */
export function TeamSlots({ game }: { game: GameType }) {
  const { data: teams } = useTeams(game)
  const recordLabel = useTeamRecordLabel(game)
  const slots = useUiStore((state) => state.slots[game])
  const [pickingSlot, setPickingSlot] = useState<0 | 1 | null>(null)

  return (
    <>
      <div className="grid grid-cols-2 gap-2.5">
        {slots.map((teamId, index) => {
          const label = `Team ${index + 1}`
          const style = TEAM_STYLES[index === 0 ? 'team1' : 'team2']
          const name = teams?.find((team) => team.id === teamId)?.name

          return (
            <button
              key={label}
              type="button"
              aria-label={
                name ? `${label}: ${name}. Change team` : `Choose ${label.toLowerCase()}`
              }
              onClick={() => {
                vibrate('selection')
                setPickingSlot(index as 0 | 1)
              }}
              className={`pressable flex h-40 min-w-0 flex-col rounded-2xl border-2 p-4 ${
                name
                  ? `items-start justify-between text-left ${style.border} ${style.solid}`
                  : `items-center justify-center gap-2 border-dashed ${style.border} ${style.text}`
              }`}
            >
              {name ? (
                <>
                  <span className="text-sm font-semibold">{label}</span>
                  <span className="numerals w-full truncate text-4xl font-extrabold">
                    {name}
                  </span>
                  <span className="text-sm">{recordLabel(teamId)}</span>
                </>
              ) : (
                <>
                  <Icon name="plus" className="size-8" />
                  <span className="font-bold">Choose {label.toLowerCase()}</span>
                </>
              )}
            </button>
          )
        })}
      </div>

      <TeamPicker
        game={game}
        slotIndex={pickingSlot}
        onClose={() => setPickingSlot(null)}
      />
    </>
  )
}
