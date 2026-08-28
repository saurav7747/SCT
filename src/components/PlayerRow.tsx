import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Player } from '../types/models'

type Props = {
  onAdd: (p: Player) => void
}

export default function PlayerRow({ onAdd }: Props){
  const [name, setName] = useState('')
  const [jersey, setJersey] = useState<number | ''>('')
  const [role, setRole] = useState<'Batter'|'Bowler'|'All-Rounder'|'Wicket-Keeper'>('Batter')
  const [isCaptain, setIsCaptain] = useState(false)

  function add(){
    if(!name.trim()) return alert('Player name required')
    const p: Player = { id: 'p-' + uuidv4(), name: name.trim(), jersey: jersey === '' ? undefined : Number(jersey), role, isCaptain }
    onAdd(p)
    setName('')
    setJersey('')
    setRole('Batter')
    setIsCaptain(false)
  }

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        <input className="p-2 rounded bg-slate-800" placeholder="Player name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="p-2 rounded bg-slate-800" placeholder="Jersey #" value={String(jersey)} onChange={e=>setJersey(e.target.value === '' ? '' : Number(e.target.value))} type="number" />
        <select className="p-2 rounded bg-slate-800" value={role} onChange={e=>setRole(e.target.value as any)}>
          <option value="Batter">Batter</option>
          <option value="Bowler">Bowler</option>
          <option value="All-Rounder">All-Rounder</option>
          <option value="Wicket-Keeper">Wicket-Keeper</option>
        </select>
      </div>
      <div className="flex items-center gap-2">
        <label className="text-sm text-secondaryText">Captain</label>
        <input type="checkbox" checked={isCaptain} onChange={e=>setIsCaptain(e.target.checked)} />
        <button onClick={add} className="ml-auto bg-accent text-white px-3 py-1 rounded">Add Player</button>
      </div>
    </div>
  )
}
