export type Player = {
  id: string
  name: string
  jersey?: number
  role?: 'Batter'|'Bowler'|'All-Rounder'|'Wicket-Keeper'
  isCaptain?: boolean
}

export type Team = {
  id: string
  name: string
  shortName?: string
  logo?: string
  players: Player[]
}

export type MatchStatus = 'Scheduled'|'Live'|'Completed'|'Cancelled'|'Awaiting Teams'

export type Match = {
  id: string
  stage: string
  group?: string
  teamAId?: string
  teamBId?: string
  status: MatchStatus
  winnerId?: string | null
  loserId?: string | null
  scorecardId?: string | null
  nextMatchId?: string | null
}

export type TournamentFormat = 'League'|'Knockout'|'League+Knockout'

export type Tournament = {
  id: string
  name: string
  logo?: string
  date?: string
  venue?: string
  overs: number
  playersPerTeam: number
  maxOversPerBowler: number
  format: TournamentFormat
  tieBreakRule?: string
  teams: Team[]
  matches: Match[]
  createdAt: string
}
