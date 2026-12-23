'use client'

import { useRouter } from 'next/navigation'
import type { GameType } from '@/lib/supabase/types'
import { DEFAULT_DOMINO_TARGET, getGameConfig } from '@/lib/game/config'
import { useActiveMatch, useStartMatch } from '@/hooks/useMatch'
import { useSettings } from '@/hooks/useSettings'
import { useUiStore } from '@/stores/ui'
import { Button } from '@/components/ui/Button'

/**
 * Starts a match from the two staged slots, or offers to resume one that is
 * already running — `matches_one_active` allows only one live match per game,
 * so starting another would fail at the database.
 */
export function StartMatch({ game }: { game: GameType }) {
  const config = getGameConfig(game)
  const router = useRouter()
  const slots = useUiStore((state) => state.slots[game])
  const startMatch = useStartMatch(game)
  const { data: activeMatch } = useActiveMatch(game)
  const { data: settings } = useSettings()

  if (activeMatch) {
    return (
      <Button
        variant="primary"
        className="min-h-14 w-full text-lg"
        onClick={() => router.push(`/${game}/play`)}
      >
        Resume match
      </Button>
    )
  }

  const [team1Id, team2Id] = slots
  const ready = team1Id !== null && team2Id !== null

  function handleStart() {
    if (!team1Id || !team2Id) return

    startMatch.mutate(
      {
        team1Id,
        team2Id,
        targetPoints: config.usesTarget
          ? (settings?.domino_target ?? DEFAULT_DOMINO_TARGET)
          : null,
      },
      { onSuccess: () => router.push(`/${game}/play`) },
    )
  }

  return (
    <Button
      variant="primary"
      className="min-h-14 w-full text-lg"
      onClick={handleStart}
      disabled={!ready || startMatch.isPending}
    >
      {ready ? 'Start match' : 'Pick two teams'}
    </Button>
  )
}
