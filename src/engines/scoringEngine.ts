// Scoring engine stub — delivery structure and simple reducer

export type ExtraType = 'WD'|'NB'|'B'|'LB'|''

export type Delivery = {
  id: string
  innings: number
  overIndex: number
  ballInOver: number
  strikerId: string
  nonStrikerId: string
  bowlerId: string
  batRuns: number
  extras: { type: ExtraType, runs: number }
  totalRuns: number
  legalDelivery: boolean
  wicket?: { type: string, dismissedPlayerId?: string, fielderId?: string }
  freeHit: boolean
  timestamp: string
}

export type InningsState = {
  total: number
  wickets: number
  overs: number
  ballsInOver: number
  strikerId?: string
  nonStrikerId?: string
  bowlerId?: string
  deliveries: Delivery[]
}

export type MatchState = {
  id: string
  teamAId: string
  teamBId: string
  innings: InningsState[]
  status: 'NotStarted'|'Innings1'|'Innings2'|'Completed'
}

export function createEmptyMatchState(id:string, teamA:string, teamB:string): MatchState{
  return {
    id,
    teamAId: teamA,
    teamBId: teamB,
    innings: [ { total:0, wickets:0, overs:0, ballsInOver:0, deliveries: [] } , { total:0, wickets:0, overs:0, ballsInOver:0, deliveries: [] } ],
    status: 'NotStarted'
  }
}

// Deterministic reducer: apply a delivery to an innings and return new state
export function applyDelivery(innings: InningsState, d: Delivery): InningsState{
  const copy: InningsState = JSON.parse(JSON.stringify(innings))
  copy.deliveries.push(d)
  copy.total += d.totalRuns
  if(d.wicket) copy.wickets += 1
  if(d.legalDelivery){
    copy.ballsInOver += 1
    if(copy.ballsInOver >= 6){
      copy.overs += 1
      copy.ballsInOver = 0
    }
  }
  return copy
}
