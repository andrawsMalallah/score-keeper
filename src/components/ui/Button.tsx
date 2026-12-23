'use client'

import type { ButtonHTMLAttributes } from 'react'
import { vibrate } from '@/lib/haptics'

type Variant =
  | 'primary'
  | 'secondary'
  | 'team1'
  | 'team2'
  | 'danger'
  | 'dangerOutline'
  | 'ghost'

/**
 * The accent is the app's own action colour (a neutral inverted from the
 * page) and is never a team's identity. team1/team2 are reserved for actions
 * that belong to one team.
 */
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent font-bold hover:opacity-90',
  secondary: 'border border-border bg-surface text-fg font-semibold hover:bg-raise',
  team1: 'bg-team1 text-on-team1 font-bold hover:opacity-90',
  team2: 'bg-team2 text-on-team2 font-bold hover:opacity-90',
  danger: 'bg-danger text-on-danger font-bold hover:opacity-90',
  // For a destructive choice that still has a confirmation step ahead of it.
  dangerOutline: 'border border-border bg-surface text-danger font-semibold hover:bg-raise',
  ghost: 'text-muted font-semibold hover:text-fg',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
}

export function Button({
  variant = 'secondary',
  className = '',
  onClick,
  ...props
}: ButtonProps) {
  return (
    <button
      // Explicit because a bare <button> inside a form defaults to submit,
      // which has caused accidental submissions in this kind of UI before.
      type="button"
      onClick={(event) => {
        vibrate('selection')
        onClick?.(event)
      }}
      className={`pressable min-h-12 rounded-2xl px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  )
}
