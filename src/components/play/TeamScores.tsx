import { formatScore } from '@/lib/format'
import { TEAM_STYLES } from '@/lib/teamStyles'

export interface TeamScore {
  name: string
  score: number
  /** A line under the score, such as the pair's Stars and Points. */
  footnote?: string
}

/** The two solid team blocks, readable from across the table. */
export function TeamScores({
  team1,
  team2,
}: {
  team1: TeamScore
  team2: TeamScore
}) {
  return (
    <div className="grid grid-cols-2 gap-1">
      <Block team={team1} className={`rounded-l-3xl rounded-r-md ${TEAM_STYLES.team1.solid}`} />
      <Block team={team2} className={`rounded-l-md rounded-r-3xl ${TEAM_STYLES.team2.solid}`} />
    </div>
  )
}

function Block({ team, className }: { team: TeamScore; className: string }) {
  return (
    <div className={`min-w-0 px-3 py-4 text-center ${className}`}>
      <p className="numerals truncate text-3xl font-bold">{team.name}</p>
      {/* Keyed by the score so a change replays the pop. */}
      <p
        key={team.score}
        className="numerals score-pop text-[clamp(3.5rem,22vw,6.25rem)] leading-none font-extrabold"
      >
        {formatScore(team.score)}
      </p>
      {team.footnote && <p className="text-sm font-semibold">{team.footnote}</p>}
    </div>
  )
}
