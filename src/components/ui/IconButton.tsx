'use client'

import type { ButtonHTMLAttributes } from 'react'
import { vibrate } from '@/lib/haptics'
import { Icon, type IconName } from './Icon'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName
  /** Required: the icon alone says nothing to a screen reader. */
  label: string
}

/** The square, thumb-sized look, shared with links that act like one. */
export const ICON_BUTTON_CLASSES =
  'pressable flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-fg hover:bg-raise'

/** A square, thumb-sized button that shows only an icon. */
export function IconButton({
  icon,
  label,
  className = '',
  onClick,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(event) => {
        vibrate('selection')
        onClick?.(event)
      }}
      className={`${ICON_BUTTON_CLASSES} disabled:opacity-40 ${className}`}
      {...props}
    >
      <Icon name={icon} />
    </button>
  )
}
