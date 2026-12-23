'use client'

import { useState } from 'react'
import { getGameConfig } from '@/lib/game/config'
import type { GameType } from '@/lib/supabase/types'
import { useMatchSummary } from '@/hooks/useMatchSummary'
import { vibrate } from '@/lib/haptics'
import { Icon, type IconName } from '@/components/ui/Icon'
import { PageHeader } from '@/components/ui/PageHeader'
import { TeamScores } from '@/components/play/TeamScores'
import { GameSettings } from './GameSettings'
import { Leaderboard } from './Leaderboard'
import { MatchHistory } from './MatchHistory'
import { PairTallies } from './PairTallies'
import { RoundTypeManager } from './RoundTypeManager'
import { SetupSection } from './SetupSection'
import { StartMatch } from './StartMatch'
import { TeamManager } from './TeamManager'
import { TeamSlots } from './TeamSlots'

const TABS = [
  { id: 'play', label: 'Play', icon: 'play' },
  { id: 'teams', label: 'Teams', icon: 'teams' },
  { id: 'standings', label: 'Standings', icon: 'standings' },
  { id: 'rules', label: 'Rules', icon: 'rules' },
] as const satisfies readonly { id: string; label: string; icon: IconName }[]

type TabId = (typeof TABS)[number]['id']

/** A game's home: one job per tab, switched from the bottom bar. */
export function SetupScreen({ game }: { game: GameType }) {
  const config = getGameConfig(game)
  const [tab, setTab] = useState<TabId>('play')

  return (
    <div className="flex flex-1 flex-col">
      <PageHeader
        title={config.label}
        subtitle={config.tagline}
        backHref="/"
        backLabel="Back to home"
      />

      {/* Keyed by tab so each one plays the arrival transition. */}
      <main
        key={tab}
        className="page-enter mx-auto w-full max-w-xl flex-1 space-y-7 px-4 pt-2 pb-28"
      >
        {tab === 'play' && (
          <PlayTab game={game} onSeeHistory={() => setTab('standings')} />
        )}

        {tab === 'teams' && <TeamManager game={game} />}

        {tab === 'standings' && (
          <>
            <SetupSection title="Leaderboard">
              <Leaderboard game={game} />
            </SetupSection>
            <SetupSection title="Team pairs">
              <PairTallies game={game} />
            </SetupSection>
            <MatchHistory game={game} />
          </>
        )}

        {tab === 'rules' && (
          <>
            <SetupSection title="Scoring">
              <GameSettings config={config} />
            </SetupSection>
            {/* Only cards scores rounds from named presets. */}
            {config.usesRoundTypes && (
              <SetupSection title="Round types">
                <RoundTypeManager />
              </SetupSection>
            )}
          </>
        )}
      </main>

      <nav
        aria-label={`${config.label} sections`}
        className="fixed inset-x-0 bottom-0 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)]"
      >
        <div className="mx-auto grid max-w-xl grid-cols-4 p-1.5">
          {TABS.map(({ id, label, icon }) => (
            <button
              key={id}
              type="button"
              aria-current={tab === id ? 'page' : undefined}
              onClick={() => {
                vibrate('selection')
                setTab(id)
              }}
              className={`pressable flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-sm ${tab === id ? 'bg-raise font-bold text-fg' : 'font-medium text-muted'}`}
            >
              <Icon name={icon} className="size-6" />
              {label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}

/** The running match if there is one, otherwise a new one to set up. */
function PlayTab({
  game,
  onSeeHistory,
}: {
  game: GameType
  onSeeHistory: () => void
}) {
  const { match, isPending, team1Name, team2Name, totals } =
    useMatchSummary(game)

  return (
    <>
      <SetupSection title={match ? 'Match running' : 'New match'}>
        {isPending ? (
          <div className="skeleton h-52" />
        ) : (
          <div className="space-y-3">
            {match ? (
              <TeamScores
                team1={{ name: team1Name, score: totals.team1 }}
                team2={{ name: team2Name, score: totals.team2 }}
              />
            ) : (
              <TeamSlots game={game} />
            )}
            <StartMatch game={game} />
          </div>
        )}
      </SetupSection>

      <MatchHistory game={game} onSeeAll={onSeeHistory} />
    </>
  )
}
