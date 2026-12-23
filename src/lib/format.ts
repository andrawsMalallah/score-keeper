/** A score as it is read aloud: a true minus sign, which carries more weight than a hyphen. */
export function formatScore(score: number): string {
  return score < 0 ? `−${Math.abs(score)}` : String(score)
}

/** A team's standing in one line. Stars stay out of the way until there is one. */
export function formatRecord(stars: number, points: number): string {
  const inHand = `${points} ${points === 1 ? 'pt' : 'pts'}`
  return stars > 0 ? `★ ${stars} · ${inHand}` : inHand
}
