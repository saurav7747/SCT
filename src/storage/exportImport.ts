import { Tournament } from '../types/models'
import { getAllTournaments, writeJSON, readJSON } from './localStorage'

export type BackupPayload = {
  version: string
  exportedAt: string
  tournaments: Tournament[]
}

export function exportAllData(): string{
  const payload: BackupPayload = {
    version: 'sct-v1',
    exportedAt: new Date().toISOString(),
    tournaments: getAllTournaments()
  }
  return JSON.stringify(payload, null, 2)
}

export function importData(jsonString: string): { ok: boolean, error?: string }{
  try{
    const parsed = JSON.parse(jsonString)
    if(!parsed || typeof parsed !== 'object') return { ok:false, error: 'Invalid JSON' }
    if(parsed.version !== 'sct-v1') return { ok:false, error: 'Unsupported backup version' }
    if(!Array.isArray(parsed.tournaments)) return { ok:false, error: 'Missing tournaments array' }

    // basic validation of tournaments
    const cleaned: Tournament[] = parsed.tournaments.map((t:any) => ({
      id: String(t.id),
      name: String(t.name || 'Untitled'),
      logo: t.logo || undefined,
      date: t.date || undefined,
      venue: t.venue || undefined,
      overs: Number(t.overs || 20),
      playersPerTeam: Number(t.playersPerTeam || 11),
      maxOversPerBowler: Number(t.maxOversPerBowler || 4),
      format: t.format || 'League',
      tieBreakRule: t.tieBreakRule || undefined,
      teams: Array.isArray(t.teams) ? t.teams : [],
      matches: Array.isArray(t.matches) ? t.matches : [],
      createdAt: t.createdAt || new Date().toISOString()
    }))

    writeJSON('sct:tournaments', cleaned)
    return { ok:true }
  }catch(e:any){
    return { ok:false, error: e?.message ?? String(e) }
  }
}
