'use client'

import { useEffect, useRef } from 'react'
import { justReachedTarget } from '@/lib/game/scoring'
import { vibrate } from '@/lib/haptics'
import { toast, useToastStore } from '@/stores/toasts'

/**
 * The domino "target reached" popup (§2.5): a toast with a "Declare a Winner"
 * button, shown when a round takes the match over its target, whether it was
 * added or edited here or arrived from another phone.
 *
 * Pass `undefined` for `reached` until the rounds have loaded.
 */
export function useTargetReachedToast(
  reached: boolean | undefined,
  onDeclare: () => void,
) {
  const previousReached = useRef<boolean | undefined>(undefined)

  // The toast outlives the render that raised it, so its button reads the
  // newest handler rather than the scores as they were at that moment.
  const onDeclareRef = useRef(onDeclare)
  useEffect(() => {
    onDeclareRef.current = onDeclare
  })

  useEffect(() => {
    const crossed = justReachedTarget(previousReached.current, reached)
    previousReached.current = reached
    if (!crossed) return

    vibrate('milestone')
    const toastId = toast.success('Target reached!', {
      label: 'Declare a Winner',
      onClick: () => onDeclareRef.current(),
    })

    // Withdrawn if the score drops back under, or the screen is left.
    return () => useToastStore.getState().dismiss(toastId)
  }, [reached])
}
