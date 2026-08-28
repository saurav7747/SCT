// Tournament engine stub — core types and simple registry

export type Team = {
  id: string
  name: string
  shortName?: string
  logo?: string
  players: string[]
}

export type MatchStatus = 'Scheduled'|'Live'|'Completed'|'Cancelled'|'Awaiting Teams'

export type Match = {
  id: string
  stage: string
  group?: string
  teamA?: string
  teamB?: string
  status: MatchStatus
  winner?: string | null
  loser?: string | null
  scorecardId?: string | null
  nextMatchId?: string | null
}

export type Tournament = {
  id: string
  name: string
  date?: string
  venue?: string
  overs?: number
  playersPerTeam?: number
  maxOversPerBowler?: number
  teams: Team[]
  matches: Match[]
  stages: string[]
  createdAt: string
}

export function createTournament(name:string): Tournament{
  return {
    id: 't-' + Date.now(),
    name,
    overs: 20,
    playersPerTeam: 11,
    maxOversPerBowler: 4,
    teams: [],
    matches: [],
    stages: [],
    createdAt: new Date().toISOString()
  }
}

// WARNING: This is a minimal engine stub for Phase 1. Full engine will live here.
