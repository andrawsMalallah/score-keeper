'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

/**
 * Launch rule from REBUILD.md §2.1: open Domino when it has an active match
 * with rounds and Cards does not; otherwise open Cards.
 *
 * The intent is resuming an interrupted game rather than a general preference —
 * an active domino match with no rounds yet is not worth interrupting the
 * default for, which is why the rounds check matters.
 */
export default function Home() {
  const router = useRouter()

  useEffect(() => {
    let cancelled = false

    async function openGame() {
      const supabase = createClient()
      const { data: activeMatches } = await supabase
        .from('matches')
        .select('game, rounds(id)')
        .eq('status', 'active')

      if (cancelled) return

      const hasRounds = (game: string) =>
        activeMatches?.some(
          (match) => match.game === game && match.rounds.length > 0,
        ) ?? false

      router.replace(
        hasRounds('domino') && !hasRounds('cards') ? '/domino' : '/cards',
      )
    }

    void openGame()
    return () => {
      cancelled = true
    }
  }, [router])

  return (
    <main className="flex flex-1 items-center justify-center text-sm text-muted">
      Opening game…
    </main>
  )
}
