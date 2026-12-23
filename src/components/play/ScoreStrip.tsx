'use client'

import { useState } from 'react'
import type { GameConfig } from '@/lib/game/config'
import { isAllowedRoundScore, winnerFromRoundScores } from '@/lib/game/scoring'
import { useDeleteRound, useEditRound, type Round } from '@/hooks/useRounds'
import type { Match } from '@/hooks/useMatch'
import { TEAM_STYLES } from '@/lib/teamStyles'
import { toast } from '@/stores/toasts'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { Modal } from '@/components/ui/Modal'
import { RoundEditor } from './RoundEditor'
import { ROUND_COLUMNS, RoundRow } from './RoundRow'

interface ScoreStripProps {
  match: Match
  rounds: Round[]
  config: GameConfig
  team1Name: string
  team2Name: string
}

/** The rounds so far; pressing one opens it for editing or deleting. */
export function ScoreStrip({
  match,
  rounds,
  config,
  team1Name,
  team2Name,
}: ScoreStripProps) {
  const editRound = useEditRound()
  const deleteRound = useDeleteRound()
  const [openRound, setOpenRound] = useState<Round | null>(null)
  const [pendingDelete, setPendingDelete] = useState<Round | null>(null)

  const roundNumber = (round: Round | null) =>
    rounds.findIndex((candidate) => candidate.id === round?.id) + 1

  function handleEdit(round: Round, t1Points: number, t2Points: number) {
    const edited = { t1_points: t1Points, t2_points: t2Points }

    if (!isAllowedRoundScore(edited, config)) {
      toast.error(`Scores cannot be below ${config.minRoundScore}.`)
      return false
    }

    // An edit can flip who won the round, and which value counts as the win
    // depends on the game — so the winner is recomputed, never assumed.
    const slot = winnerFromRoundScores(edited, config)

    if (slot === null) {
      toast.error('The two scores are equal. Change one to set a winner.')
      return false
    }

    editRound.mutate({
      matchId: match.id,
      roundId: round.id,
      t1Points,
      t2Points,
      winnerTeamId: slot === 'team1' ? match.team1_id : match.team2_id,
    })
    return true
  }

  return (
    <div className="card px-4 py-1">
      <div aria-hidden="true" className={`py-2 text-sm font-semibold text-muted ${ROUND_COLUMNS}`}>
        <span className="text-left">Rnd</span>
        <span className={`truncate ${TEAM_STYLES.team1.text}`}>{team1Name}</span>
        <span className={`truncate ${TEAM_STYLES.team2.text}`}>{team2Name}</span>
      </div>

      {rounds.length === 0 ? (
        <p className="border-t border-border py-10 text-center text-muted">
          No rounds yet. Add the first one below.
        </p>
      ) : (
        <>
          <ol className="divide-y divide-border border-t border-border">
            {rounds.map((round, index) => (
              <RoundRow
                key={round.id}
                round={round}
                index={index}
                team1Name={team1Name}
                team2Name={team2Name}
                onOpen={() => setOpenRound(round)}
              />
            ))}
          </ol>
          <p className="border-t border-border py-3 text-center text-sm text-muted">
            Tap a round to edit or delete it
          </p>
        </>
      )}

      <Modal
        open={openRound !== null}
        title={`Round ${roundNumber(openRound) || ''}`}
        onClose={() => setOpenRound(null)}
      >
        {openRound && (
          <RoundEditor
            round={openRound}
            team1Name={team1Name}
            team2Name={team2Name}
            allowNegative={config.minRoundScore === null}
            onSave={(t1, t2) => {
              if (handleEdit(openRound, t1, t2)) setOpenRound(null)
            }}
            onDelete={() => {
              setPendingDelete(openRound)
              setOpenRound(null)
            }}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={pendingDelete !== null}
        title={`Delete round ${roundNumber(pendingDelete) || ''}?`}
        body="The totals and rounds-won counts update to match."
        confirmLabel="Delete"
        destructive
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return
          deleteRound.mutate({ matchId: match.id, roundId: pendingDelete.id })
          setPendingDelete(null)
        }}
      />
    </div>
  )
}
