'use client'

import { DEFAULT_DOMINO_TARGET, type GameConfig } from '@/lib/game/config'
import { DEFAULT_POINTS_ROLLOVER } from '@/lib/game/tallies'
import {
  SETTINGS_BOUNDS,
  useSettings,
  useUpdateSettings,
} from '@/hooks/useSettings'
import { Stepper } from '@/components/ui/Stepper'

/**
 * Settings for one game. Which controls appear is driven by GameConfig rather
 * than by branching on the game name — only domino has a target, so only domino
 * shows a target picker.
 */
export function GameSettings({ config }: { config: GameConfig }) {
  const { data: settings, isPending } = useSettings()
  const updateSettings = useUpdateSettings()

  if (isPending) {
    return <div className="skeleton h-28" />
  }

  // The settings row is created on first change, so fall back to the same
  // defaults the migration declares.
  const rolloverColumn = config.rolloverSetting
  const rollover = settings?.[rolloverColumn] ?? DEFAULT_POINTS_ROLLOVER
  const target = settings?.domino_target ?? DEFAULT_DOMINO_TARGET

  return (
    <div className="card divide-y divide-border">
      <Stepper
        label="Points rollover"
        value={rollover}
        min={SETTINGS_BOUNDS.pointsRollover.min}
        max={SETTINGS_BOUNDS.pointsRollover.max}
        hint={`Every ${rollover} points become 1 star.`}
        onChange={(value) =>
          updateSettings.mutate({ [rolloverColumn]: value })
        }
      />

      {config.usesTarget && (
        <Stepper
          label="Target score"
          value={target}
          min={SETTINGS_BOUNDS.dominoTarget.min}
          max={SETTINGS_BOUNDS.dominoTarget.max}
          step={10}
          hint="A winner cannot be declared until a team reaches this score."
          onChange={(value) => updateSettings.mutate({ domino_target: value })}
        />
      )}
    </div>
  )
}
