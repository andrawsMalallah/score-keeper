'use client'

import { useState } from 'react'
import type { Round } from '@/hooks/useRounds'
import type { Slot } from '@/lib/game/scoring'
import { pressPadKey, replaceWithPadKey, type PadKey } from '@/lib/numberPad'
import { formatScore } from '@/lib/format'
import { vibrate } from '@/lib/haptics'
import { TEAM_STYLES } from '@/lib/teamStyles'
import { toast } from '@/stores/toasts'
import { Button } from '@/components/ui/Button'
import { NumberPad } from './NumberPad'

/**
 * Hand-editing a round's two scores: press a team's box, then type on the pad.
 * Mounted only while a round is open, so the drafts initialise from props
 * rather than being reset by an effect.
 */
export function RoundEditor({
  round,
  team1Name,
  team2Name,
  allowNegative,
  onSave,
  onDelete,
}: {
  round: Round
  team1Name: string
  team2Name: string
  allowNegative: boolean
  onSave: (t1Points: number, t2Points: number) => void
  onDelete: () => void
}) {
  const [drafts, setDrafts] = useState<Record<Slot, string>>({
    team1: String(round.t1_points),
    team2: String(round.t2_points),
  })
  const [activeSlot, setActiveSlot] = useState<Slot>('team1')
  // True until the first key on a box, which then types over its saved score.
  const [isUntouched, setIsUntouched] = useState(true)

  function selectSlot(slot: Slot) {
    vibrate('selection')
    setActiveSlot(slot)
    setIsUntouched(true)
  }

  function handlePadKey(key: PadKey) {
    const press = isUntouched ? replaceWithPadKey : pressPadKey
    setDrafts((current) => ({
      ...current,
      [activeSlot]: press(current[activeSlot], key),
    }))
    setIsUntouched(false)
  }

  function save() {
    const isMissing = (draft: string) => draft === '' || draft === '-'
    if (isMissing(drafts.team1) || isMissing(drafts.team2)) {
      toast.error('Enter both scores.')
      return
    }
    onSave(Number(drafts.team1), Number(drafts.team2))
  }

  /** A physical keyboard types into the pad too. */
  function handleKeyDown(event: React.KeyboardEvent) {
    if (/^\d$/.test(event.key)) handlePadKey(event.key as PadKey)
    else if (event.key === 'Backspace') handlePadKey('back')
    else if (event.key === '-' && allowNegative) handlePadKey('sign')
  }

  return (
    <div className="flex flex-col gap-3 short:gap-2" onKeyDown={handleKeyDown}>
      <div className="grid grid-cols-2 gap-2.5">
        <ScoreBox
          name={team1Name}
          team="team1"
          value={drafts.team1}
          selected={activeSlot === 'team1'}
          onSelect={() => selectSlot('team1')}
        />
        <ScoreBox
          name={team2Name}
          team="team2"
          value={drafts.team2}
          selected={activeSlot === 'team2'}
          onSelect={() => selectSlot('team2')}
        />
      </div>

      {round.note && (
        <p className="rounded-xl bg-raise px-3 py-2 text-muted">{round.note}</p>
      )}

      <NumberPad allowNegative={allowNegative} onPress={handlePadKey} />

      <Button variant="primary" className="min-h-14 text-lg" onClick={save}>
        Save round
      </Button>
      <Button variant="dangerOutline" onClick={onDelete}>
        Delete round
      </Button>
    </div>
  )
}

function ScoreBox({
  name,
  team,
  value,
  selected,
  onSelect,
}: {
  name: string
  team: Slot
  value: string
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`pressable min-w-0 rounded-2xl border-2 px-3 py-2 text-center ${
        selected ? `${TEAM_STYLES[team].border} bg-raise` : 'border-border'
      }`}
    >
      <span className={`block truncate font-bold ${TEAM_STYLES[team].text}`}>{name}</span>
      <span className="numerals block text-4xl font-extrabold text-fg">
        {/* A lone minus is a number still being typed. */}
        {value === '' ? '–' : value === '-' ? '−' : formatScore(Number(value))}
      </span>
    </button>
  )
}
