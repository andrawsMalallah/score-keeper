import type { GameType } from '@/lib/supabase/types'

/**
 * The single source of divergence between Cards and Domino.
 *
 * The original app.js duplicated every function across the two games
 * (addRound/addDominoRound, two sidebars, two leaderboards) over ~2,000 lines.
 * Everything that differs between the games belongs in this object so that the
 * route tree and component set stay shared. Adding a third game should mean
 * adding a config entry, not forking a component.
 */
export interface GameConfig {
  /** Which total wins: cards is a golf-style low score, domino is a race up. */
  winnerIs: 'lower' | 'higher'
  /** Floor for the loser's hand points. Cards requires at least 2; domino allows 0. */
  minLoserPoints: number
  /** Floor for either score when editing a round; null where negatives are legal
   *  (a cards winner takes points off their total). */
  minRoundScore: number | null
  /** Cards scores rounds from named presets; domino has none. */
  usesRoundTypes: boolean
  /** Domino blocks declaring a winner until a team reaches the target. */
  usesTarget: boolean
  /** The settings column holding this game's Points-to-Star rollover. */
  rolloverSetting: 'cards_points_rollover' | 'domino_points_rollover'
  /** Human label for the game, used in tabs and the title badge. */
  label: string
  /** Glyph shown in the title badge while a match of this game is running. */
  badgeGlyph: string
  /** How the game is won, in a few words. */
  tagline: string
}

/** The domino target until the account saves its own; matches the schema default. */
export const DEFAULT_DOMINO_TARGET = 151

export const GAME_CONFIGS: Record<GameType, GameConfig> = {
  cards: {
    winnerIs: 'lower',
    minLoserPoints: 2,
    minRoundScore: null,
    usesRoundTypes: true,
    usesTarget: false,
    rolloverSetting: 'cards_points_rollover',
    label: 'Cards',
    badgeGlyph: '♠',
    tagline: 'Lowest total wins',
  },
  domino: {
    winnerIs: 'higher',
    minLoserPoints: 0,
    minRoundScore: 0,
    usesRoundTypes: false,
    usesTarget: true,
    rolloverSetting: 'domino_points_rollover',
    label: 'Domino',
    badgeGlyph: '🁺',
    tagline: 'First to the target wins',
  },
}

export function getGameConfig(game: GameType): GameConfig {
  return GAME_CONFIGS[game]
}

/** Narrowing helper for route params, which arrive as untrusted strings. */
export function isGameType(value: string): value is GameType {
  return value === 'cards' || value === 'domino'
}
