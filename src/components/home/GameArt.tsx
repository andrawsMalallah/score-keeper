import type { GameType } from '@/lib/supabase/types'

/** The drawing on each game's home tile. */
export function GameArt({ game }: { game: GameType }) {
  return (
    <svg
      viewBox="0 0 110 90"
      aria-hidden="true"
      className="h-20 w-auto [@media(min-height:760px)]:h-24"
    >
      {game === 'cards' ? <CardsArt /> : <DominoArt />}
    </svg>
  )
}

/** Two fanned playing cards, one in each team colour. */
function CardsArt() {
  return (
    <>
      <g transform="rotate(-14 35 50)">
        <rect x="14" y="14" width="44" height="64" rx="7" fill="var(--team1)" />
        <path
          d="M36 33c6 7 11 11 11 16a6 6 0 0 1-9 5l2 9h-8l2-9a6 6 0 0 1-9-5c0-5 5-9 11-16z"
          fill="var(--on-team1)"
        />
      </g>
      <g transform="rotate(10 72 48)">
        <rect x="50" y="12" width="44" height="64" rx="7" fill="var(--team2)" />
        <path
          d="M72 58c-7-6-12-10-12-15a6 6 0 0 1 12-3 6 6 0 0 1 12 3c0 5-5 9-12 15z"
          fill="var(--on-team2)"
        />
      </g>
    </>
  )
}

/** A single tilted domino tile. */
function DominoArt() {
  const pips = [
    [21, 34],
    [31, 46],
    [41, 58],
    [68, 34],
    [90, 34],
    [68, 58],
    [90, 58],
  ]

  return (
    <g transform="rotate(-12 55 45)">
      <rect x="8" y="22" width="94" height="48" rx="9" fill="var(--accent)" />
      <path d="M55 28v36" stroke="var(--on-accent)" strokeWidth="3" />
      {pips.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="var(--on-accent)" />
      ))}
    </g>
  )
}
