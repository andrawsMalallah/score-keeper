import { describe, expect, it } from 'vitest'
import { pressPadKey, replaceWithPadKey } from './numberPad'

describe('pressPadKey', () => {
  it('appends a digit', () => {
    expect(pressPadKey('1', '8')).toBe('18')
  })

  it('replaces a lone zero instead of writing 07', () => {
    expect(pressPadKey('0', '7')).toBe('7')
  })

  it('keeps a zero that is part of a number', () => {
    expect(pressPadKey('1', '0')).toBe('10')
    expect(pressPadKey('', '0')).toBe('0')
  })

  it('stops at four digits', () => {
    expect(pressPadKey('1234', '5')).toBe('1234')
  })

  it('erases the last digit', () => {
    expect(pressPadKey('18', 'back')).toBe('1')
    expect(pressPadKey('', 'back')).toBe('')
  })

  it('clears everything', () => {
    expect(pressPadKey('18', 'clear')).toBe('')
  })
})

describe('pressPadKey with negative scores', () => {
  it('flips the sign either way', () => {
    expect(pressPadKey('25', 'sign')).toBe('-25')
    expect(pressPadKey('-25', 'sign')).toBe('25')
  })

  it('takes the sign before any digit', () => {
    expect(pressPadKey('', 'sign')).toBe('-')
    expect(pressPadKey('-', '5')).toBe('-5')
  })

  it('does not leave a leading zero behind a minus', () => {
    expect(pressPadKey('-0', '7')).toBe('-7')
  })

  it('limits the digits, not the minus sign', () => {
    expect(pressPadKey('-123', '4')).toBe('-1234')
    expect(pressPadKey('-1234', '5')).toBe('-1234')
  })
})

describe('typing over a saved score', () => {
  it('replaces the number with the first digit and keeps its sign', () => {
    expect(replaceWithPadKey('-25', '5')).toBe('-5')
    expect(replaceWithPadKey('160', '4')).toBe('4')
  })

  it('edits rather than replaces for the other keys', () => {
    expect(replaceWithPadKey('160', 'back')).toBe('16')
    expect(replaceWithPadKey('-25', 'sign')).toBe('25')
    expect(replaceWithPadKey('-25', 'clear')).toBe('')
  })
})
