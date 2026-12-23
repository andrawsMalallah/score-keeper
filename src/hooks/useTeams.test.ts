import { describe, expect, it } from 'vitest'
import { newTeamError, teamNameById, type Team } from './useTeams'

const teams: Team[] = [
  { id: 'a', user_id: 'u', game: 'cards', name: 'Alpha', created_at: '' },
]

describe('teamNameById', () => {
  it('names the team', () => {
    expect(teamNameById(teams, 'a')).toBe('Alpha')
  })

  it('shows a dash for an unknown team or before teams load', () => {
    expect(teamNameById(teams, 'z')).toBe('—')
    expect(teamNameById(undefined, 'a')).toBe('—')
  })
})

describe('newTeamError', () => {
  it('asks for a name when there is none', () => {
    expect(newTeamError(teams, '', 'cards')).toBe('Enter a team name.')
  })

  it('refuses a name already taken, whatever its case', () => {
    expect(newTeamError(teams, 'alpha', 'cards')).toBe('"alpha" already exists in cards.')
  })

  it('accepts a new name', () => {
    expect(newTeamError(teams, 'Bravo', 'cards')).toBeNull()
  })
})
