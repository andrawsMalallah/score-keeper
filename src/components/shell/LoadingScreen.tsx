/**
 * Shown while the app works out whether there is a session. It is also what
 * the static HTML contains, so it appears before any script has run.
 */
export function LoadingScreen() {
  return (
    <div
      role="status"
      className="flex flex-1 flex-col items-center justify-center gap-6 p-4"
    >
      <div aria-hidden="true" className="flex gap-2.5">
        <span className="loading-tile flex h-24 w-19 items-center justify-center rounded-2xl bg-team1 font-display text-6xl font-extrabold text-on-team1">
          S
        </span>
        <span className="loading-tile flex h-24 w-19 items-center justify-center rounded-2xl bg-team2 font-display text-6xl font-extrabold text-on-team2 [animation-delay:0.2s]">
          K
        </span>
      </div>
      <p className="font-display text-4xl font-extrabold text-fg">Score Keeper</p>
      <p className="text-muted">Loading your scores…</p>
    </div>
  )
}
