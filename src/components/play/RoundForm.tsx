'use client'

import { useState } from 'react'
import type { GameConfig } from '@/lib/game/config'
import { scoreCardsRound, scoreDominoRound, type Slot } from '@/lib/game/scoring'
import { defaultRoundTypeId } from '@/lib/game/roundTypes'
import { pressPadKey, type Digit, type PadKey } from '@/lib/numberPad'
import { formatScore } from '@/lib/format'
import { useRoundTypes, type RoundType } from '@/hooks/useRoundTypes'
import { useAddRound } from '@/hooks/useRounds'
import type { Match } from '@/hooks/useMatch'
import { toast } from '@/stores/toasts'
import { vibrate } from '@/lib/haptics'
import { TEAM_STYLES } from '@/lib/teamStyles'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { NumberPad } from './NumberPad'

interface RoundFormProps {
  match: Match
  config: GameConfig
  team1Name: string
  team2Name: string
  /** Called once the round is on the sheet. */
  onSaved: () => void
}

/**
 * Entry for one round, shared by both games. What differs is config-driven:
 * cards shows round-type pills and requires at least 2 loser points, domino
 * shows neither and allows 0. It lives inside a modal, so closing the modal
 * is what resets it for the next round.
 */
export function RoundForm({
  match,
  config,
  team1Name,
  team2Name,
  onSaved,
}: RoundFormProps) {
  const addRound = useAddRound()
  const { data: roundTypes } = useRoundTypes()

  const [winner, setWinner] = useState<Slot | null>(null)
  const [roundTypeId, setRoundTypeId] = useState<string | null>(null)
  const [loserPoints, setLoserPoints] = useState('')
  const [note, setNote] = useState('')
  const [noteOpen, setNoteOpen] = useState(false)

  const selectedType: RoundType | undefined = config.usesRoundTypes
    ? roundTypes?.find(
        (type) => type.id === (roundTypeId ?? defaultRoundTypeId(roundTypes)),
      )
    : undefined

  // A round type carrying fixed loser points locks the pad and fills them in.
  const lockedLoserPoints = selectedType?.loser_pts ?? null
  const shownPoints = lockedLoserPoints?.toString() ?? loserPoints

  const loser = winner === null ? null : winner === 'team1' ? 'team2' : 'team1'
  const loserName = loser === 'team1' ? team1Name : team2Name

  function handlePadKey(key: PadKey) {
    setLoserPoints((current) => pressPadKey(current, key))
  }

  /** A physical keyboard types into the pad too. */
  function handleKeyDown(event: React.KeyboardEvent) {
    const target = event.target as HTMLElement
    if (target.tagName === 'INPUT') {
      if (event.key === 'Enter') handleSubmit()
      return
    }
    if (lockedLoserPoints !== null) return
    if (/^\d$/.test(event.key)) handlePadKey(event.key as Digit)
    if (event.key === 'Backspace') handlePadKey('back')
  }

  function handleSubmit() {
    if (!winner) {
      toast.error('Pick which team won the round.')
      return
    }

    if (config.usesRoundTypes && !selectedType) {
      toast.error('Pick a round type.')
      return
    }

    if (shownPoints === '') {
      toast.error(
        config.minLoserPoints > 0
          ? `Enter the loser's hand points (${config.minLoserPoints} or more).`
          : "Enter the loser's hand points.",
      )
      return
    }
    const points = Number(shownPoints)
    if (points < config.minLoserPoints) {
      toast.error(`Loser's points must be ${config.minLoserPoints} or more.`)
      return
    }

    // The two games score a round completely differently; both live in
    // lib/game/scoring so no component decides who gets what.
    const totals =
      config.usesRoundTypes && selectedType
        ? scoreCardsRound(winner, selectedType.winner_pts, points)
        : scoreDominoRound(winner, points)

    addRound.mutate({
      matchId: match.id,
      t1Points: totals.team1,
      t2Points: totals.team2,
      winnerTeamId: winner === 'team1' ? match.team1_id : match.team2_id,
      winnerPts: selectedType?.winner_pts ?? null,
      note: note.trim(),
    })

    vibrate('roundAdded')
    onSaved()
  }

  return (
    <div className="flex flex-col gap-3 short:gap-2" onKeyDown={handleKeyDown}>
      <fieldset>
        <legend className="mb-2 font-semibold text-muted">Who won the round?</legend>
        <div className="grid grid-cols-2 gap-2.5">
          <WinnerButton
            name={team1Name}
            selected={winner === 'team1'}
            team="team1"
            onClick={() => setWinner('team1')}
          />
          <WinnerButton
            name={team2Name}
            selected={winner === 'team2'}
            team="team2"
            onClick={() => setWinner('team2')}
          />
        </div>
      </fieldset>

      {config.usesRoundTypes && roundTypes && roundTypes.length > 0 && (
        <fieldset className="min-w-0">
          <legend className="sr-only">Round type</legend>
          <div className="flex flex-wrap gap-2">
            {roundTypes.map((type) => {
              const isSelected = selectedType?.id === type.id
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => {
                    setRoundTypeId(type.id)
                    vibrate('selection')
                  }}
                  aria-pressed={isSelected}
                  className={`pressable min-h-11 rounded-full border px-4 ${
                    isSelected
                      ? 'border-accent bg-accent font-bold text-on-accent'
                      : 'border-border font-medium text-fg'
                  }`}
                >
                  {type.name} {formatScore(type.winner_pts)}
                </button>
              )
            })}
          </div>
        </fieldset>
      )}

      <div
        className={`flex min-h-16 items-center justify-between gap-3 rounded-2xl border-2 px-4 ${
          loser === null ? 'border-border' : TEAM_STYLES[loser].border
        }`}
      >
        <span className="min-w-0 font-semibold text-fg">
          {loser === null ? "Loser's hand points" : `${loserName}'s hand points`}
          {lockedLoserPoints !== null && (
            <span className="block text-sm font-medium text-muted">
              Fixed by {selectedType?.name}
            </span>
          )}
        </span>
        <output aria-live="polite" className="numerals text-5xl font-extrabold text-fg">
          {shownPoints || '–'}
        </output>
      </div>

      <NumberPad disabled={lockedLoserPoints !== null} onPress={handlePadKey} />

      {noteOpen ? (
        <div>
          <label htmlFor="round-note" className="sr-only">
            Note
          </label>
          <input
            id="round-note"
            autoFocus
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Note"
            maxLength={200}
            className="field w-full"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setNoteOpen(true)}
          className="flex min-h-11 items-center justify-center gap-2 font-semibold text-muted"
        >
          <Icon name="note" />
          Add a note
        </button>
      )}

      <Button variant="primary" className="min-h-14 text-lg" onClick={handleSubmit}>
        Save round
      </Button>
    </div>
  )
}

function WinnerButton({
  name,
  selected,
  team,
  onClick,
}: {
  name: string
  selected: boolean
  team: Slot
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={() => {
        vibrate('selection')
        onClick()
      }}
      aria-pressed={selected}
      className={`pressable flex min-h-15 min-w-0 items-center justify-center gap-2 rounded-2xl border-2 px-3 text-lg font-bold ${
        selected
          ? `${TEAM_STYLES[team].border} ${TEAM_STYLES[team].solid}`
          : 'border-border text-fg'
      }`}
    >
      {selected && <Icon name="check" />}
      <span className="truncate">{name}</span>
    </button>
  )
}
