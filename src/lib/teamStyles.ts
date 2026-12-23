import type { Slot } from './game/scoring'

/**
 * Each side's classes, so team 1's colour marks team 1 everywhere it appears.
 * Written out in full because Tailwind only generates classes it can read.
 */
export const TEAM_STYLES: Record<
  Slot,
  { solid: string; border: string; text: string; color: string }
> = {
  team1: {
    solid: 'bg-team1 text-on-team1',
    border: 'border-team1',
    text: 'text-team1-text',
    color: 'var(--team1)',
  },
  team2: {
    solid: 'bg-team2 text-on-team2',
    border: 'border-team2',
    text: 'text-team2-text',
    color: 'var(--team2)',
  },
}
