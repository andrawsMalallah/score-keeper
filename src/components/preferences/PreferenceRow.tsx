'use client'

import { vibrate } from '@/lib/haptics'
import { Icon, type IconName } from '@/components/ui/Icon'

/** A labelled group of preference rows. */
export function PreferenceGroup({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section>
      <h2 className="mb-2 text-sm font-bold text-muted">{title}</h2>
      <div className="card divide-y divide-border">
        {children}
      </div>
    </section>
  )
}

export function PreferenceRow({
  icon,
  label,
  destructive = false,
  disabled = false,
  onClick,
}: {
  icon: IconName
  label: string
  destructive?: boolean
  disabled?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        vibrate('selection')
        onClick()
      }}
      className={`flex min-h-16 w-full items-center gap-4 px-4 text-left text-lg font-semibold disabled:opacity-40 ${destructive ? 'text-danger' : 'text-fg'}`}
    >
      <Icon name={icon} className="size-6" />
      <span className="flex-1">{label}</span>
      {!destructive && <Icon name="chevron" className="size-5 text-muted" />}
    </button>
  )
}
