'use client'

import { useState } from 'react'
import type { GameType } from '@/lib/supabase/types'
import { readTally } from '@/lib/game/tallies'
import { TEAM_STYLES } from '@/lib/teamStyles'
import { usePairTally, useResetPairTally } from '@/hooks/usePairTally'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'

interface PairTallyRailProps {
  game: GameType
  team1Id: string
  team2Id: string
  team1Name: string
  team2Name: string
}

/**
 * "Overall Score" rail (§2.6): Stars/Points for the active match's team pair.
 * Scoped to this pair only — Alpha-vs-Bravo and Alpha-vs-Charlie tallies never
 * mix, since pair_tallies keys on both team ids.
 */
export function PairTallyRail({
  game,
  team1Id,
  team2Id,
  team1Name,
  team2Name,
}: PairTallyRailProps) {
  const { data: tally, isPending } = usePairTally(game, team1Id, team2Id)
  const resetTally = useResetPairTally(game, team1Id, team2Id)
  const [confirmReset, setConfirmReset] = useState(false)

  if (isPending) return null

  const row = tally ?? null
  const team1Scores = readTally(row, team1Id)
  const team2Scores = readTally(row, team2Id)

  return (
    <div className="rounded-2xl border border-border p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-bold text-fg">Overall score</h3>
        <Button variant="ghost" onClick={() => setConfirmReset(true)}>
          Reset
        </Button>
      </div>

      <div className="mt-3 grid grid-cols-2 divide-x divide-border">
        <TallyColumn
          name={team1Name}
          accentClass={TEAM_STYLES.team1.text}
          scores={team1Scores}
        />
        <TallyColumn
          name={team2Name}
          accentClass={TEAM_STYLES.team2.text}
          scores={team2Scores}
        />
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="Reset counters?"
        body={`Stars and Points for ${team1Name} vs ${team2Name} both go back to 0. This does not affect match history or the leaderboard's rounds-won count.`}
        confirmLabel="Reset"
        destructive
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetTally.mutate()
          setConfirmReset(false)
        }}
      />
    </div>
  )
}

function TallyColumn({
  name,
  accentClass,
  scores,
}: {
  name: string
  accentClass: string
  scores: { stars: number; points: number }
}) {
  return (
    <div className="px-3 text-center first:pl-0 last:pr-0">
      <p className={`truncate font-bold ${accentClass}`}>{name}</p>
      <div className="mt-2 flex items-baseline justify-center gap-4">
        <Stat label="Stars" value={scores.stars} size="lg" />
        <Stat label="Points" value={scores.points} size="sm" />
      </div>
    </div>
  )
}

function Stat({
  label,
  value,
  size,
}: {
  label: string
  value: number
  size: 'lg' | 'sm'
}) {
  return (
    <div>
      <p
        className={`numerals leading-none font-bold text-fg ${size === 'lg' ? 'text-3xl' : 'text-xl'}`}
      >
        {value}
      </p>
      <p className="mt-1 text-xs text-muted">
        {label}
      </p>
    </div>
  )
}
