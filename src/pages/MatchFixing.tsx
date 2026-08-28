import React from 'react'
import { getAllTournaments, saveTournament } from '../storage/localStorage'
import { generateFixturesForTournament, createGroups } from '../engines/matchEngine'

export default function MatchFixing(){
  const [tournaments, setTournaments] = React.useState(() => getAllTournaments())
  const [selectedTournamentId, setSelectedTournamentId] = React.useState<string | null>(()=> localStorage.getItem('sct:activeTournament') || null)
  const [groupCount, setGroupCount] = React.useState<number>(2)
  const [previewGroups, setPreviewGroups] = React.useState<any[]>([])
  const [previewMatches, setPreviewMatches] = React.useState<any[]>([])

  React.useEffect(()=>{
    const onStorage = (e: StorageEvent) =>{
      if(e.key === 'sct:tournaments') setTournaments(getAllTournaments())
    }
    window.addEventListener('storage', onStorage)
    return ()=> window.removeEventListener('storage', onStorage)
  }, [])

  const tournament = tournaments.find(t=>t.id === selectedTournamentId) ?? tournaments[0]

  function preview(){
    if(!tournament) return alert('Select a tournament')
    const teamIds = tournament.teams.map(t=>t.id)
    const groups = createGroups(teamIds, groupCount)
    setPreviewGroups(groups)
    const matches = generateFixturesForTournament(teamIds, tournament.format, groupCount)
    setPreviewMatches(matches)
  }

  function generate(){
    if(!tournament) return alert('Select a tournament')
    const teamIds = tournament.teams.map(t=>t.id)
    const matches = generateFixturesForTournament(teamIds, tournament.format, groupCount)
    tournament.matches = matches
    saveTournament(tournament)
    alert('Fixtures generated and saved to tournament')
  }

  return (
    <div className="space-y-4">
      <div className="bg-card p-4 rounded-xl">
        <h2 className="text-lg font-semibold">Match Fixing Setup</h2>
        <p className="text-secondaryText mt-1">Select tournament, configure groups, preview and generate fixtures.</p>

        <div className="mt-3">
          <label className="text-sm text-secondaryText">Tournament</label>
          <select className="w-full p-2 mt-1 rounded bg-slate-800" value={tournament?.id ?? ''} onChange={e=>setSelectedTournamentId(e.target.value)}>
            {tournaments.map(t=> <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-3">
          <div>
            <label className="text-sm text-secondaryText">Groups</label>
            <input type="number" min={1} value={groupCount} onChange={e=>setGroupCount(Number(e.target.value))} className="w-full p-2 mt-1 rounded bg-slate-800" />
          </div>

          <div className="flex items-end">
            <button onClick={preview} className="w-full bg-slate-700 px-3 py-2 rounded">Preview</button>
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <button onClick={generate} className="bg-accent px-4 py-2 rounded text-white">Generate Fixtures</button>
          <button onClick={()=>{ if(!tournament) return; tournament.matches = []; saveTournament(tournament); alert('Fixtures cleared') }} className="px-4 py-2 rounded bg-red-600">Clear Fixtures</button>
        </div>
      </div>

      <div className="bg-card p-4 rounded-xl">
        <h3 className="font-semibold">Preview Groups</h3>
        <div className="mt-2 space-y-2">
          {previewGroups.length === 0 && <div className="text-secondaryText">No preview. Click Preview.</div>}
          {previewGroups.map(g => (
            <div key={g.id} className="p-2 bg-slate-800 rounded">
              <div className="font-medium">{g.name}</div>
              <div className="text-sm text-secondaryText">Teams: {g.teamIds.length}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card p-4 rounded-xl">
        <h3 className="font-semibold">Preview Matches</h3>
        <div className="mt-2 space-y-2">
          {previewMatches.length === 0 && <div className="text-secondaryText">No matches. Click Preview.</div>}
          {previewMatches.map((m:any, idx)=> (
            <div key={m.id} className="p-2 bg-slate-800 rounded flex justify-between items-center">
              <div>
                <div className="text-sm">{m.stage} {m.group ? `• ${m.group}` : ''}</div>
                <div className="font-medium">{m.teamAId ?? 'TBD'} vs {m.teamBId ?? 'TBD'}</div>
              </div>
              <div className="text-sm text-secondaryText">#{idx+1}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
