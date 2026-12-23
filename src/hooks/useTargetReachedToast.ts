'use client'

import { useEffect, useRef } from 'react'
import { shouldAnnounceTarget, type TargetState, type Totals } from '@/lib/game/scoring'
import { vibrate } from '@/lib/haptics'
import { toast, useToastStore } from '@/stores/toasts'

/**
 * The domino "target reached" popup (§2.5): a toast with a "Declare a Winner"
 * button, shown whenever a round leaves the match at or over its target,
 * whether it was added or edited here or arrived from another phone.
 *
 * Pass `undefined` for `reached` until the rounds have loaded.
 */
export function useTargetReachedToast(
  reached: boolean | undefined,
  totals: Totals,
  onDeclare: () => void,
) {
  const previousState = useRef<TargetState | undefined>(undefined)
  // Taken apart so the effect runs on a real score change, not on every render.
  const { team1, team2 } = totals

  // The toast outlives the render that raised it, so its button reads the
  // newest handler rather than the scores as they were at that moment.
  const onDeclareRef = useRef(onDeclare)
  useEffect(() => {
    onDeclareRef.current = onDeclare
  })

  useEffect(() => {
    const previous = previousState.current
    const current =
      reached === undefined ? undefined : { reached, totals: { team1, team2 } }
    previousState.current = current
    if (!current || !shouldAnnounceTarget(previous, current)) return

    vibrate('milestone')
    const toastId = toast.success('Target reached!', {
      label: 'Declare a Winner',
      onClick: () => onDeclareRef.current(),
    })

    // Withdrawn when the scores change again, or the screen is left.
    return () => useToastStore.getState().dismiss(toastId)
  }, [reached, team1, team2])
}
