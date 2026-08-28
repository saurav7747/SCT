import { v4 as uuidv4 } from 'uuid'
import { Team, Match } from '../types/models'

export type Group = {
  id: string
  name: string
  teamIds: string[]
}

// Create groups from team list. Tries to balance teams across groups.
export function createGroups(teamIds: string[], groupCount: number): Group[]{
  if(groupCount <= 0) groupCount = 1
  const groups: Group[] = Array.from({length: groupCount}, (_, i) => ({ id: 'g-' + (i+1), name: `Group ${String.fromCharCode(65+i)}`, teamIds: [] }))

  // Distribute teams round-robin for balance
  teamIds.forEach((tid, idx) => {
    const g = idx % groupCount
    groups[g].teamIds.push(tid)
  })

  return groups
}

// Generate round-robin fixtures for each group (each pair plays once)
export function generateGroupFixtures(groups: Group[], stageName = 'Group Stage'): Match[]{
  const matches: Match[] = []

  groups.forEach(group => {
    const ids = group.teamIds
    for(let i=0;i<ids.length;i++){
      for(let j=i+1;j<ids.length;j++){
        const m: Match = {
          id: 'm-' + uuidv4(),
          stage: stageName,
          group: group.name,
          teamAId: ids[i],
          teamBId: ids[j],
          status: 'Scheduled',
          winnerId: undefined,
          loserId: undefined,
          scorecardId: undefined,
          nextMatchId: undefined
        }
        matches.push(m)
      }
    }
  })

  return matches
}

// Generate a single-elimination knockout bracket from an array of team IDs.
// Fills byes if needed to reach next power of two. Returns matches list where matches later rounds are appended after earlier rounds.
export function generateKnockoutBracket(teamIds: string[], stagePrefix = 'Knockout'): Match[]{
  if(teamIds.length === 0) return []
  // Find next power of two
  let size = 1
  while(size < teamIds.length) size <<= 1
  const slots = Array.from({length: size}, (_, i) => teamIds[i] ?? null)

  const matches: Match[] = []

  // Create initial round matches from slots
  const roundMatches: string[] = []
  for(let i=0;i<size;i+=2){
    const a = slots[i]
    const b = slots[i+1]
    const matchId = 'm-' + uuidv4()
    const m: Match = {
      id: matchId,
      stage: `${stagePrefix} Round 1`,
      group: undefined,
      teamAId: a ?? undefined,
      teamBId: b ?? undefined,
      status: 'Scheduled',
      winnerId: undefined,
      loserId: undefined,
      scorecardId: undefined,
      nextMatchId: undefined
    }
    matches.push(m)
    roundMatches.push(matchId)
  }

  // Build subsequent rounds
  let currentRound = roundMatches
  let round = 2
  while(currentRound.length > 1){
    const nextRound: string[] = []
    for(let i=0;i<currentRound.length;i+=2){
      const left = currentRound[i]
      const right = currentRound[i+1]
      const matchId = 'm-' + uuidv4()
      const m: Match = {
        id: matchId,
        stage: `${stagePrefix} Round ${round}`,
        group: undefined,
        teamAId: undefined,
        teamBId: undefined,
        status: 'Awaiting Teams',
        winnerId: undefined,
        loserId: undefined,
        scorecardId: undefined,
        nextMatchId: undefined
      }
      // Link previous matches to this next match via nextMatchId. We will set nextMatchId on previous matches to point here.
      const leftMatch = matches.find(x=>x.id === left)
      const rightMatch = matches.find(x=>x.id === right)
      if(leftMatch) leftMatch.nextMatchId = matchId
      if(rightMatch) rightMatch.nextMatchId = matchId

      matches.push(m)
      nextRound.push(matchId)
    }
    currentRound = nextRound
    round++
  }

  return matches
}

// Convenience: generate fixtures based on tournament format
export function generateFixturesForTournament(teamIds: string[], format: 'League'|'Knockout'|'League+Knockout', groupsCount?: number){
  if(format === 'Knockout'){
    return generateKnockoutBracket(teamIds)
  }
  if(format === 'League'){
    const gCount = groupsCount && groupsCount > 0 ? groupsCount : 1
    const groups = createGroups(teamIds, gCount)
    return generateGroupFixtures(groups)
  }
  // League + Knockout: create group fixtures then knockout bracket using top teams — selecting top teams not implemented here.
  // For now, create group fixtures only and return them. Integration to build knockout from group standings will be later.
  const gCount = groupsCount && groupsCount > 0 ? groupsCount : 1
  const groups = createGroups(teamIds, gCount)
  return generateGroupFixtures(groups)
}
