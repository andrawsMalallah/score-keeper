import { describe, expect, it } from 'vitest'

import { isMatchRoute } from './routes'

describe('isMatchRoute', () => {
  it('matches the live match screen of either game', () => {
    expect(isMatchRoute('/cards/play')).toBe(true)
    // The static export serves routes with a trailing slash.
    expect(isMatchRoute('/domino/play/')).toBe(true)
  })

  it('leaves setup screens and the root alone', () => {
    expect(isMatchRoute('/cards')).toBe(false)
    expect(isMatchRoute('/domino/')).toBe(false)
    expect(isMatchRoute('/')).toBe(false)
  })
})
