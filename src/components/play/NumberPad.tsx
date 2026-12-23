'use client'

import type { PadKey } from '@/lib/numberPad'
import { vibrate } from '@/lib/haptics'
import { Icon } from '@/components/ui/Icon'

const KEYS: PadKey[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'back']

/** Keys that need a spoken name because their face is a symbol. */
const KEY_LABELS: Partial<Record<PadKey, string>> = {
  back: 'Delete last digit',
  clear: 'Clear',
  sign: 'Change between plus and minus',
}

/**
 * The app's own number keys, so entering a score never raises the phone
 * keyboard over the form.
 */
export function NumberPad({
  disabled = false,
  allowNegative = false,
  onPress,
}: {
  disabled?: boolean
  /** Adds a full-width plus/minus key under the digits. */
  allowNegative?: boolean
  onPress: (key: PadKey) => void
}) {
  const keys: PadKey[] = allowNegative ? [...KEYS, 'sign'] : KEYS

  return (
    <div className="grid grid-cols-3 gap-2">
      {keys.map((key) => (
        <button
          key={key}
          type="button"
          disabled={disabled}
          aria-label={KEY_LABELS[key]}
          onClick={() => {
            vibrate('selection')
            onPress(key)
          }}
          className={`pressable numerals flex h-13 short:h-11 items-center justify-center rounded-xl bg-raise text-3xl font-semibold text-fg disabled:opacity-40 ${
            key === 'sign' ? 'col-span-3' : ''
          }`}
        >
          {key === 'back' ? (
            <Icon name="backspace" className="size-6" />
          ) : key === 'clear' ? (
            'C'
          ) : key === 'sign' ? (
            '+ / −'
          ) : (
            key
          )}
        </button>
      ))}
    </div>
  )
}
