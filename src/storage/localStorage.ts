import { Tournament } from '../types/models'

const KEY_TOURNAMENTS = 'sct:tournaments'
const KEY_VERSION = 'sct:version'

export function readJSON<T>(key:string): T | null{
  try{
    const v = localStorage.getItem(key)
    if(!v) return null
    return JSON.parse(v) as T
  }catch(e){
    console.error('localStorage read error', e)
    return null
  }
}

export function writeJSON(key:string, value:any){
  try{
    localStorage.setItem(key, JSON.stringify(value))
  }catch(e){
    console.error('localStorage write error', e)
  }
}

export function getAllTournaments(): Tournament[]{
  const t = readJSON<Tournament[]>(KEY_TOURNAMENTS)
  return t ?? []
}

export function saveTournament(tournament: Tournament){
  const all = getAllTournaments()
  const idx = all.findIndex(t=>t.id === tournament.id)
  if(idx >= 0){
    all[idx] = tournament
  } else {
    all.push(tournament)
  }
  writeJSON(KEY_TOURNAMENTS, all)
}

export function deleteTournament(tournamentId: string){
  const all = getAllTournaments().filter(t=>t.id !== tournamentId)
  writeJSON(KEY_TOURNAMENTS, all)
}

export function clearAll(){
  // WARNING: destructive
  localStorage.removeItem(KEY_TOURNAMENTS)
}

export function setAppVersion(v:string){
  writeJSON(KEY_VERSION, v)
}

export function getAppVersion(): string | null{
  return readJSON<string>(KEY_VERSION)
}
