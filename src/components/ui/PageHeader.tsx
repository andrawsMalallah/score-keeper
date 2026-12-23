import Link from 'next/link'
import { Icon } from './Icon'
import { ICON_BUTTON_CLASSES } from './IconButton'

/** A screen's title with its way back, plus an optional action on the right. */
export function PageHeader({
  title,
  subtitle,
  backHref,
  backLabel,
  action,
}: {
  title: string
  subtitle?: string
  backHref: string
  backLabel: string
  action?: React.ReactNode
}) {
  return (
    <header className="mx-auto flex w-full max-w-xl items-center gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-3">
      <Link
        href={backHref}
        aria-label={backLabel}
        className={ICON_BUTTON_CLASSES}
      >
        <Icon name="back" />
      </Link>
      <div className="min-w-0 flex-1">
        <h1 className="truncate font-display text-3xl leading-tight font-extrabold text-fg">
          {title}
        </h1>
        {subtitle && <p className="truncate text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}
