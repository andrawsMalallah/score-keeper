'use client'

import { useState } from 'react'
import type { GameType } from '@/lib/supabase/types'
import { useUiStore } from '@/stores/ui'
import {
  TEAM_NAME_MAX_LENGTH,
  newTeamError,
  useAddTeam,
  useTeams,
} from '@/hooks/useTeams'
import { useTeamRecordLabel } from '@/hooks/useLeaderboard'
import { toast } from '@/stores/toasts'
import { vibrate } from '@/lib/haptics'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Modal } from '@/components/ui/Modal'

interface TeamPickerProps {
  game: GameType
  /** Which position is being filled; null keeps the list closed. */
  slotIndex: 0 | 1 | null
  onClose: () => void
}

/** The team list for one position. Picking a team fills it and closes. */
export function TeamPicker({ game, slotIndex, onClose }: TeamPickerProps) {
  const [isAdding, setIsAdding] = useState(false)

  function close() {
    setIsAdding(false)
    onClose()
  }

  return (
    <Modal
      open={slotIndex !== null}
      title={`Choose team ${(slotIndex ?? 0) + 1}`}
      onClose={close}
    >
      {slotIndex !== null &&
        (isAdding ? (
          <NewTeamForm game={game} slotIndex={slotIndex} onDone={close} />
        ) : (
          <>
            <TeamList game={game} slotIndex={slotIndex} onPicked={close} />
            <button
              type="button"
              onClick={() => setIsAdding(true)}
              className="pressable flex min-h-14 shrink-0 items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border text-lg font-bold text-fg"
            >
              <Icon name="plus" />
              Add a new team
            </button>
          </>
        ))}
    </Modal>
  )
}

function TeamList({
  game,
  slotIndex,
  onPicked,
}: {
  game: GameType
  slotIndex: 0 | 1
  onPicked: () => void
}) {
  const { data: teams, isPending } = useTeams(game)
  const recordLabel = useTeamRecordLabel(game)
  const slots = useUiStore((state) => state.slots[game])
  const setSlot = useUiStore((state) => state.setSlot)
  const otherIndex = slotIndex === 0 ? 1 : 0

  if (isPending) return <div className="skeleton h-40 shrink-0" />

  if (!teams || teams.length === 0) {
    return <p className="text-muted">No teams yet. Add the first one below.</p>
  }

  return (
    <ul className="min-h-0 divide-y divide-border overflow-y-auto pr-3">
      {teams.map((team) => {
        const takenByOther = slots[otherIndex] === team.id

        return (
          <li key={team.id}>
            <button
              type="button"
              disabled={takenByOther}
              aria-pressed={slots[slotIndex] === team.id}
              onClick={() => {
                vibrate('selection')
                setSlot(game, slotIndex, team.id)
                onPicked()
              }}
              className="flex min-h-15 w-full items-center gap-3 text-left text-lg font-semibold text-fg disabled:text-muted"
            >
              <span className="min-w-0 flex-1 truncate">{team.name}</span>
              <span className="numerals shrink-0 text-base font-semibold text-muted">
                {takenByOther
                  ? `Already team ${otherIndex + 1}`
                  : recordLabel(team.id)}
              </span>
              {slots[slotIndex] === team.id && <Icon name="check" />}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

/** Adds a team and puts it straight into the position being filled. */
function NewTeamForm({
  game,
  slotIndex,
  onDone,
}: {
  game: GameType
  slotIndex: 0 | 1
  onDone: () => void
}) {
  const { data: teams } = useTeams(game)
  const addTeam = useAddTeam(game)
  const setSlot = useUiStore((state) => state.setSlot)
  const [name, setName] = useState('')

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const trimmed = name.trim()
    const problem = newTeamError(teams, trimmed, game)
    if (problem) {
      toast.error(problem)
      return
    }

    addTeam.mutate(trimmed, {
      // Only now is there a real id to hold on to.
      onSuccess: (team) => {
        setSlot(game, slotIndex, team.id)
        onDone()
      },
    })
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <label htmlFor="picker-new-team" className="font-semibold text-muted">
        New team name
      </label>
      <input
        id="picker-new-team"
        autoFocus
        value={name}
        onChange={(event) => setName(event.target.value)}
        maxLength={TEAM_NAME_MAX_LENGTH}
        className="field"
      />
      <Button type="submit" variant="primary" disabled={addTeam.isPending}>
        {addTeam.isPending ? 'Adding…' : 'Add and choose'}
      </Button>
    </form>
  )
}
