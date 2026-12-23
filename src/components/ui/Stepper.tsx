'use client'

import { useState } from 'react'
import { parseWholeNumber } from '@/lib/wholeNumber'
import { IconButton } from './IconButton'

interface StepperProps {
  label: string
  value: number
  min: number
  max?: number
  step?: number
  /** Explains the setting's consequence, e.g. what rollover actually does. */
  hint?: string
  onChange: (value: number) => void
}

/**
 * Number setting with explicit -/+ controls. The controls exist because these
 * are touch targets on a phone at a table; the text input stays editable for
 * anyone who would rather type a big number than tap thirty times.
 */
export function Stepper({
  label,
  value,
  min,
  max,
  step = 1,
  hint,
  onChange,
}: StepperProps) {
  const clamp = (next: number) =>
    Math.min(max ?? Number.MAX_SAFE_INTEGER, Math.max(min, next))

  const inputId = `stepper-${label.toLowerCase().replace(/\s+/g, '-')}`

  // What is being typed, or null when the field just shows the saved value.
  // Held back until the field is left so a half-typed number is never clamped
  // or saved ("1" on the way to "15").
  const [draft, setDraft] = useState<string | null>(null)

  function commitDraft() {
    if (draft === null) return
    setDraft(null)
    const typed = parseWholeNumber(draft)
    // A cleared or invalid field falls back to the saved value.
    if (typed !== null && clamp(typed) !== value) onChange(clamp(typed))
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 p-4">
      <div className="min-w-40 flex-1">
        <label htmlFor={inputId} className="text-lg font-semibold text-fg">
          {label}
        </label>
        {hint && <p className="text-sm text-muted">{hint}</p>}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <IconButton
          icon="minus"
          label={`Decrease ${label}`}
          onClick={() => onChange(clamp(value - step))}
          disabled={value <= min}
        />

        <input
          id={inputId}
          type="number"
          inputMode="numeric"
          value={draft ?? value}
          min={min}
          max={max}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commitDraft}
          onKeyDown={(event) => {
            if (event.key === 'Enter') commitDraft()
            if (event.key === 'Escape') setDraft(null)
          }}
          className="field numerals w-20 text-center text-2xl font-bold"
        />

        <IconButton
          icon="plus"
          label={`Increase ${label}`}
          onClick={() => onChange(clamp(value + step))}
          disabled={max !== undefined && value >= max}
        />
      </div>
    </div>
  )
}
