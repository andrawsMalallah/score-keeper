'use client'

import { useEffect, useRef } from 'react'
import { fireConfetti } from '@/lib/confetti'
import { formatScore } from '@/lib/format'
import type { Slot } from '@/lib/game/scoring'
import { TEAM_STYLES } from '@/lib/teamStyles'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'

export interface VictoryData {
  winnerName: string
  winnerTeam: Slot
  rounds: number
  totalScore: number
  margin: number
  /** Carried so "Rematch" can restart with the same teams even after
   *  the finished match has already been cleared from the active-match cache. */
  team1Id: string
  team2Id: string
  targetPoints: number | null
}

interface VictoryModalProps {
  data: VictoryData | null
  onRematch: () => void
  onEndGame: () => void
}

/**
 * The victory moment (§2.9): cup, winner name, three stat boxes, confetti.
 * `data` is captured by the caller at declare time so the modal keeps showing
 * the finished match's numbers even after the active-match query flips to null.
 */
export function VictoryModal({ data, onRematch, onEndGame }: VictoryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (data && dialog && !dialog.open) {
      dialog.showModal()
      fireConfetti()
    }
  }, [data])

  if (!data) return null

  const winnerStyle = TEAM_STYLES[data.winnerTeam]

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="victory-modal-title"
      // Escape and the Android back gesture close the dialog on their own,
      // which would leave the caller holding a victory with nothing on screen.
      onCancel={(event) => {
        event.preventDefault()
        onEndGame()
      }}
      className="m-auto w-[calc(100vw-2rem)] max-w-md overflow-hidden rounded-3xl border border-border bg-surface text-center text-fg motion-safe:open:animate-[modal-in_300ms_cubic-bezier(0.22,1,0.36,1)]"
    >
      <div
        className={`flex flex-col items-center gap-2 px-6 py-7 ${winnerStyle.solid}`}
      >
        <Logo className="size-24" starColor={winnerStyle.color} />
        <h2
          id="victory-modal-title"
          className="font-display text-5xl leading-none font-extrabold break-words"
        >
          {data.winnerName} wins!
        </h2>
      </div>

      <div className="space-y-5 p-5">
        <div className="grid grid-cols-3 gap-2">
          <StatBox label="Rounds" value={String(data.rounds)} />
          <StatBox label="Total score" value={formatScore(data.totalScore)} />
          <StatBox label="Margin" value={String(data.margin)} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="secondary"
            onClick={() => {
              dialogRef.current?.close()
              onEndGame()
            }}
          >
            End game
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              dialogRef.current?.close()
              onRematch()
            }}
          >
            Rematch
          </Button>
        </div>
      </div>
    </dialog>
  )
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-raise px-2 py-3">
      <p className="numerals text-3xl font-bold text-fg">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  )
}
