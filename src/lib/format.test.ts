import { describe, expect, it } from 'vitest'
import { formatRecord, formatScore } from './format'

describe('formatScore', () => {
  it('writes a negative score with a real minus sign', () => {
    expect(formatScore(-25)).toBe('−25')
  })

  it('leaves zero and positive scores as they are', () => {
    expect(formatScore(0)).toBe('0')
    expect(formatScore(47)).toBe('47')
  })
})

describe('formatRecord', () => {
  it('shows stars and points once a team has a star', () => {
    expect(formatRecord(2, 7)).toBe('★ 2 · 7 pts')
  })

  it('says one point in the singular', () => {
    expect(formatRecord(0, 1)).toBe('1 pt')
    expect(formatRecord(3, 1)).toBe('★ 3 · 1 pt')
  })

  it('shows only points before the first star', () => {
    expect(formatRecord(0, 4)).toBe('4 pts')
  })
})
