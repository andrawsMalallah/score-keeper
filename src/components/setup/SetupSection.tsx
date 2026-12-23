/** A titled stretch of a screen. Not a card itself, so lists inside never nest. */
export function SetupSection({
  title,
  action,
  children,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-bold text-fg">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}
