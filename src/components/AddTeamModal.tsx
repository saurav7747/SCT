import React, { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Team, Player } from '../types/models'
import { getAllTournaments, saveTournament } from '../storage/localStorage'

type Props = {
  isOpen: boolean
  onClose: ()=>void
  tournamentId: string
}

export default function AddTeamModal({ isOpen, onClose, tournamentId }: Props){
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [shortName, setShortName] = useState('')
  const [logoDataUrl, setLogoDataUrl] = useState<string|undefined>(undefined)
  const [players, setPlayers] = useState<Player[]>([])

  useEffect(()=>{
    if(!isOpen){
      setStep(1); setName(''); setShortName(''); setLogoDataUrl(undefined); setPlayers([])
    }
  }, [isOpen])

  function onLogoFile(f?: File){
    if(!f) return
    const reader = new FileReader()
    reader.onload = ()=>{
      setLogoDataUrl(String(reader.result))
    }
    reader.readAsDataURL(f)
  }

  function addPlayer(p: Player){
    // ensure only one captain
    if(p.isCaptain){
      setPlayers(prev => prev.map(pp=>({...pp, isCaptain:false})).concat(p))
    } else {
      setPlayers(prev => prev.concat(p))
    }
  }

  function removePlayer(id: string){
    setPlayers(prev => prev.filter(p=>p.id !== id))
  }

  function save(){
    if(!name.trim()) return alert('Team name required')
    const team: Team = { id: 'team-' + uuidv4(), name: name.trim(), shortName: shortName || undefined, logo: logoDataUrl, players }
    const all = getAllTournaments()
    const t = all.find(x=>x.id === tournamentId)
    if(!t) return alert('Tournament not found')
    t.teams = t.teams.concat(team)
    saveTournament(t)
    onClose()
  }

  if(!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-xl bg-card rounded-xl p-4">
        <h3 className="text-lg font-semibold">{step===1? 'Team Details' : 'Players'}</h3>
        {step === 1 && (
          <div className="mt-3 space-y-3">
            <div>
              <label className="text-sm text-secondaryText">Team Logo</label>
              <div className="mt-2 flex items-center gap-2">
                <div className="w-16 h-16 bg-slate-800 rounded overflow-hidden flex items-center justify-center">
                  {logoDataUrl ? <img src={logoDataUrl} alt="logo" className="w-full h-full object-cover" /> : <div className="text-sm">Logo</div>}
                </div>
                <input type="file" accept="image/*" onChange={e=>onLogoFile(e.target.files?.[0])} />
              </div>
            </div>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Team Name *" className="w-full p-3 rounded bg-slate-800" />
            <input value={shortName} onChange={e=>setShortName(e.target.value)} placeholder="Short Name" className="w-full p-3 rounded bg-slate-800" />
            <div className="flex justify-end gap-2">
              <button onClick={onClose} className="px-3 py-2 rounded bg-slate-700">Cancel</button>
              <button onClick={()=>setStep(2)} className="px-3 py-2 rounded bg-accent text-white">Continue</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-3 space-y-3">
            <div className="text-sm text-secondaryText">Team: {name || 'Untitled'}</div>
            <div className="space-y-2">
              {players.length === 0 && <div className="text-secondaryText">No players added yet.</div>}
              {players.map(p => (
                <div key={p.id} className="p-2 bg-slate-800 rounded flex items-center justify-between">
                  <div>
                    <div className="font-medium">{p.name} {p.isCaptain ? <span className="text-xs text-accent">(C)</span> : null}</div>
                    <div className="text-sm text-secondaryText">#{p.jersey ?? '-'} • {p.role}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={()=>{
                      // promote to captain
                      setPlayers(prev => prev.map(pp=> pp.id === p.id ? {...pp, isCaptain:true} : {...pp, isCaptain:false}))
                    }} className="px-2 py-1 rounded bg-slate-700">Make C</button>
                    <button onClick={()=>removePlayer(p.id)} className="px-2 py-1 rounded bg-red-600">Delete</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-700">
              {/* inline player add form */}
              <PlayerAdder onAdd={addPlayer} />
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button onClick={()=>setStep(1)} className="px-3 py-2 rounded bg-slate-700">Back</button>
              <button onClick={save} className="px-3 py-2 rounded bg-accent text-white">Save Team</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function PlayerAdder({onAdd}:{onAdd:(p:Player)=>void}){
  const [name, setName] = useState('')
  const [jersey, setJersey] = useState<number | ''>('')
  const [role, setRole] = useState<'Batter'|'Bowler'|'All-Rounder'|'Wicket-Keeper'>('Batter')
  const [isCaptain, setIsCaptain] = useState(false)

  function add(){
    if(!name.trim()) return alert('Player name required')
    const p: Player = { id: 'p-' + uuidv4(), name: name.trim(), jersey: jersey === '' ? undefined : Number(jersey), role, isCaptain }
    onAdd(p)
    setName(''); setJersey(''); setRole('Batter'); setIsCaptain(false)
  }

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        <input value={name} onChange={e=>setName(e.target.value)} className="p-2 rounded bg-slate-800" placeholder="Player name" />
        <input value={String(jersey)} onChange={e=>setJersey(e.target.value === '' ? '' : Number(e.target.value))} className="p-2 rounded bg-slate-800" placeholder="Jersey #" />
        <select value={role} onChange={e=>setRole(e.target.value as any)} className="p-2 rounded bg-slate-800">
          <option value="Batter">Batter</option>
          <option value="Bowler">Bowler</option>
          <option value="All-Rounder">All-Rounder</option>
          <option value="Wicket-Keeper">Wicket-Keeper</option>
        </select>
      </div>
      <div className="flex items-center gap-2">
        <label className="text-sm text-secondaryText">Captain</label>
        <input type="checkbox" checked={isCaptain} onChange={e=>setIsCaptain(e.target.checked)} />
        <button onClick={add} className="ml-auto px-3 py-1 rounded bg-accent text-white">Add Player</button>
      </div>
    </div>
  )
}
