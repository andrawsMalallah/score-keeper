export type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'

/** `sign` is only offered when editing a saved score, which may be negative. */
export type PadKey = Digit | 'back' | 'clear' | 'sign'

/** No hand in either game comes near five digits, so a stuck thumb stops here. */
const MAX_DIGITS = 4

/** What the number on the pad reads after one more key. */
export function pressPadKey(current: string, key: PadKey): string {
  if (key === 'clear') return ''
  if (key === 'back') return current.slice(0, -1)

  const isNegative = current.startsWith('-')
  const minus = isNegative ? '-' : ''
  const digits = isNegative ? current.slice(1) : current

  if (key === 'sign') return isNegative ? digits : `-${digits}`
  if (digits === '0') return minus + key
  return digits.length >= MAX_DIGITS ? current : current + key
}

/**
 * The first key pressed on a score that is already saved. A digit starts the
 * number afresh, as typing over selected text would, but keeps the minus: the
 * sign has its own key.
 */
export function replaceWithPadKey(saved: string, key: PadKey): string {
  const isDigit = key >= '0' && key <= '9'
  if (!isDigit) return pressPadKey(saved, key)
  return pressPadKey(saved.startsWith('-') ? '-' : '', key)
}
