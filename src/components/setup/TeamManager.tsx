'use client'

import { useState } from 'react'
import type { GameType } from '@/lib/supabase/types'
import {
  TEAM_NAME_MAX_LENGTH,
  duplicateNameMessage,
  isDuplicateName,
  newTeamError,
  useAddTeam,
  useDeleteTeam,
  useRenameTeam,
  useTeams,
  type Team,
} from '@/hooks/useTeams'
import { useUiStore } from '@/stores/ui'
import { toast } from '@/stores/toasts'
import { useTeamRecordLabel } from '@/hooks/useLeaderboard'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { IconButton } from '@/components/ui/IconButton'

export function TeamManager({ game }: { game: GameType }) {
  const { data: teams, isPending } = useTeams(game)
  const addTeam = useAddTeam(game)
  const renameTeam = useRenameTeam(game)
  const deleteTeam = useDeleteTeam(game)

  const recordLabel = useTeamRecordLabel(game)
  const removeTeamFromSlots = useUiStore((state) => state.removeTeamFromSlots)

  const [newName, setNewName] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [pendingDelete, setPendingDelete] = useState<Team | null>(null)

  function handleAdd() {
    const name = newName.trim()
    const problem = newTeamError(teams, name, game)
    if (problem) {
      toast.error(problem)
      return
    }

    addTeam.mutate(name)
    setNewName('')
  }

  /** An empty or unchanged name just closes the editor; a taken one keeps it open. */
  function handleRename(team: Team, name: string) {
    if (name && name !== team.name) {
      if (isDuplicateName(teams, name, team.id)) {
        toast.error(duplicateNameMessage(name, game))
        return
      }
      renameTeam.mutate({ id: team.id, name })
    }
    setEditingId(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <label htmlFor="new-team" className="sr-only">
          New team name
        </label>
        <input
          id="new-team"
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && handleAdd()}
          placeholder="Add a team"
          maxLength={TEAM_NAME_MAX_LENGTH}
          className="field flex-1"
        />
        <Button variant="primary" onClick={handleAdd}>
          Add
        </Button>
      </div>

      {isPending ? (
        <div className="skeleton h-40" />
      ) : teams && teams.length > 0 ? (
        <ul className="card divide-y divide-border">
          {teams.map((team) => (
            <TeamRow
              key={team.id}
              team={team}
              record={recordLabel(team.id)}
              isEditing={editingId === team.id}
              onStartEdit={() => setEditingId(team.id)}
              onCancelEdit={() => setEditingId(null)}
              onRename={(name) => handleRename(team, name)}
              onDelete={() => setPendingDelete(team)}
            />
          ))}
        </ul>
      ) : (
        <p className="card border-dashed p-6 text-center text-muted">
          No teams yet. Add two to start a match.
        </p>
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        title={`Delete ${pendingDelete?.name}?`}
        body="This also removes the team's tallies, match history and rounds won. This cannot be undone."
        confirmLabel="Delete"
        destructive
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return
          // Clear the slot first: a deleted team left staged would render as an
          // empty slot that still blocks the other one.
          removeTeamFromSlots(pendingDelete.id)
          deleteTeam.mutate(pendingDelete.id)
          setPendingDelete(null)
        }}
      />
    </div>
  )
}

interface TeamRowProps {
  team: Team
  /** Stars and Points, once loaded. */
  record: string | undefined
  isEditing: boolean
  onStartEdit: () => void
  onCancelEdit: () => void
  onRename: (name: string) => void
  onDelete: () => void
}

function TeamRow({
  team,
  record,
  isEditing,
  onStartEdit,
  onCancelEdit,
  onRename,
  onDelete,
}: TeamRowProps) {
  if (isEditing) {
    return (
      <li className="flex items-center gap-2 p-2">
        <RenameForm team={team} onSubmit={onRename} onCancel={onCancelEdit} />
      </li>
    )
  }

  return (
    <li className="flex items-center gap-2 p-2 pl-4">
      <div className="min-w-0 flex-1">
        <p className="truncate text-lg font-semibold text-fg">{team.name}</p>
        {record && <p className="numerals text-muted">{record}</p>}
      </div>
      <IconButton icon="edit" label={`Rename ${team.name}`} onClick={onStartEdit} />
      <IconButton icon="trash" label={`Delete ${team.name}`} onClick={onDelete} />
    </li>
  )
}

/**
 * Split out so the draft state initialises from props on mount rather than
 * being reset by an effect. TeamRow renders this only while editing, so
 * entering edit mode mounts a fresh copy already holding the current name.
 */
function RenameForm({
  team,
  onSubmit,
  onCancel,
}: {
  team: Team
  onSubmit: (name: string) => void
  onCancel: () => void
}) {
  const [draft, setDraft] = useState(team.name)

  return (
    <>
      <label htmlFor={`rename-${team.id}`} className="sr-only">
        Rename {team.name}
      </label>
      <input
        id={`rename-${team.id}`}
        // Pre-filled and selected on open (§2.2), so replacing the whole name —
        // the common case — takes a single keystroke.
        autoFocus
        onFocus={(event) => event.target.select()}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') onSubmit(draft.trim())
          if (event.key === 'Escape') onCancel()
        }}
        maxLength={TEAM_NAME_MAX_LENGTH}
        className="field flex-1"
      />
      <IconButton icon="check" label="Save name" onClick={() => onSubmit(draft.trim())} />
      <IconButton icon="close" label="Cancel rename" onClick={onCancel} />
    </>
  )
}
