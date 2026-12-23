/**
 * The whole number a text field holds, or null when it holds none. Exists
 * because Number('') is 0, which turns a cleared field into a real value.
 */
export function parseWholeNumber(text: string): number | null {
  if (text.trim() === '') return null
  const value = Number(text)
  return Number.isInteger(value) ? value : null
}
