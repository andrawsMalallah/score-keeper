'use client'

import { Button } from './Button'

/** Fetches the next page of a list; render it only while there is one. */
export function LoadMoreButton({
  isLoading,
  onClick,
}: {
  isLoading: boolean
  onClick: () => void
}) {
  return (
    <Button variant="ghost" className="w-full" disabled={isLoading} onClick={onClick}>
      {isLoading ? 'Loading…' : 'Load more'}
    </Button>
  )
}
