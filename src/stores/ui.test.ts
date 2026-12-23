import { beforeEach, describe, expect, it } from 'vitest'
import { useUiStore } from './ui'

const slotsFor = (game: 'cards' | 'domino') => useUiStore.getState().slots[game]

beforeEach(() => {
  useUiStore.setState({ slots: { cards: [null, null], domino: [null, null] } })
})

describe('setSlot', () => {
  it('puts a team in the chosen position only', () => {
    useUiStore.getState().setSlot('cards', 1, 'bravo')

    expect(slotsFor('cards')).toEqual([null, 'bravo'])
    expect(slotsFor('domino')).toEqual([null, null])
  })

  it('replaces the team already in that position', () => {
    useUiStore.getState().setSlot('cards', 0, 'alpha')
    useUiStore.getState().setSlot('cards', 0, 'charlie')

    expect(slotsFor('cards')).toEqual(['charlie', null])
  })
})

describe('removeTeamFromSlots', () => {
  it('empties the position holding a deleted team', () => {
    useUiStore.getState().setSlot('cards', 0, 'alpha')
    useUiStore.getState().setSlot('cards', 1, 'bravo')
    useUiStore.getState().removeTeamFromSlots('alpha')

    expect(slotsFor('cards')).toEqual([null, 'bravo'])
  })
})
