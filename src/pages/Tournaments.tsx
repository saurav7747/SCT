import React from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Tournament } from '../types/models'
import { useTournaments } from '../hooks/useTournaments'

export default function Tournaments({onNavigate}:{onNavigate?:(r:string)=>void}){
  const { tournaments, addOrUpdate, refresh } = useTournaments()
  const [showForm, setShowForm] = React.useState(false)
  const [name, setName] = React.useState('')
  const [date, setDate] = React.useState('')
  const [venue, setVenue] = React.useState('')
  const [overs, setOvers] = React.useState(20)
  const [players, setPlayers] = React.useState(11)
  const [maxOvers, setMaxOvers] = React.useState(4)
  const [format, setFormat] = React.useState<'League'|'Knockout'|'League+Knockout'>('League')

  function createTournament(){
    if(!name.trim()) return alert('Tournament name is required')
    const t: Tournament = {
      id: 't-' + uuidv4(),
      name: name.trim(),
      date: date || undefined,
      venue: venue || undefined,
      logo: undefined,
      overs,
      playersPerTeam: players,
      maxOversPerBowler: maxOvers,
      format,
      tieBreakRule: undefined,
      teams: [],
      matches: [],
      createdAt: new Date().toISOString()
    }
    addOrUpdate(t)
    setShowForm(false)
    // navigate to teams
    onNavigate?.('teams')
  }

  return (
    <div className="space-y-4">
      <div className="bg-card p-4 rounded-xl">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold">Tournaments</h2>
            <p className="text-secondaryText mt-1">Create and manage tournaments.</p>
          </div>
          <div>
            <button onClick={()=>setShowForm(s=>!s)} className="bg-accent text-white px-4 py-2 rounded-lg">{showForm? 'Close' : '+ Create Tournament'}</button>
          </div>
        </div>

        {showForm && (
          <div className="mt-4 space-y-3">
            <input value={name} onChange={e=>setName(e.target.value)} className="w-full p-3 rounded-lg bg-slate-800" placeholder="Tournament Name *" />
            <div className="grid grid-cols-2 gap-2">
              <input value={date} onChange={e=>setDate(e.target.value)} type="date" className="p-3 rounded-lg bg-slate-800" />
              <input value={venue} onChange={e=>setVenue(e.target.value)} placeholder="Venue" className="p-3 rounded-lg bg-slate-800" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <input value={overs} onChange={e=>setOvers(Number(e.target.value))} type="number" min={1} className="p-3 rounded-lg bg-slate-800" placeholder="Overs" />
              <input value={players} onChange={e=>setPlayers(Number(e.target.value))} type="number" min={1} className="p-3 rounded-lg bg-slate-800" placeholder="Players per Team" />
              <input value={maxOvers} onChange={e=>setMaxOvers(Number(e.target.value))} type="number" min={1} className="p-3 rounded-lg bg-slate-800" placeholder="Max overs per bowler" />
            </div>
            <div>
              <label className="text-sm text-secondaryText">Format</label>
              <select value={format} onChange={e=>setFormat(e.target.value as any)} className="w-full p-3 rounded-lg bg-slate-800 mt-1">
                <option value="League">League</option>
                <option value="Knockout">Knockout</option>
                <option value="League+Knockout">League + Knockout</option>
              </select>
            </div>
            <div className="flex justify-end">
              <button onClick={createTournament} className="bg-accent px-4 py-2 rounded-lg text-white">Create Tournament</button>
            </div>
          </div>
        )}

      </div>

      <div className="bg-card p-4 rounded-xl">
        <h3 className="font-medium">Your tournaments</h3>
        <div className="mt-3 space-y-2">
          {tournaments.length === 0 && <p className="text-secondaryText">No tournaments yet.</p>}
          {tournaments.map(t => (
            <div key={t.id} className="p-3 bg-slate-800 rounded-lg flex justify-between items-center">
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-secondaryText">Teams: {t.teams.length} • Overs: {t.overs}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>onNavigate?.('teams')} className="px-3 py-1 rounded bg-slate-700">Teams</button>
                <button onClick={()=>alert('Open tournament details (not implemented)')} className="px-3 py-1 rounded bg-slate-700">Open</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
