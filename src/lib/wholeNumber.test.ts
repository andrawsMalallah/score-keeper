import { describe, expect, it } from 'vitest'

import { parseWholeNumber } from './wholeNumber'

describe('parseWholeNumber', () => {
  it('reads a whole number', () => {
    expect(parseWholeNumber('151')).toBe(151)
  })

  it('treats a cleared field as no value rather than zero', () => {
    expect(parseWholeNumber('')).toBeNull()
    expect(parseWholeNumber('   ')).toBeNull()
  })

  it('rejects fractions and non-numbers', () => {
    expect(parseWholeNumber('2.5')).toBeNull()
    expect(parseWholeNumber('abc')).toBeNull()
  })
})
