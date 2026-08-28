import React from 'react'
import { Team, Player } from '../types/models'

export default function TeamCard({team, onEdit, onManagePlayers, onRemove}:{team:Team, onEdit:()=>void, onManagePlayers:()=>void, onRemove:()=>void}){
  return (
    <div className="p-3 bg-slate-800 rounded-lg flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-slate-700 rounded flex items-center justify-center">
          {team.logo ? <img src={team.logo} alt={team.name} className="w-full h-full object-cover rounded" /> : <div className="text-sm">{team.shortName ?? team.name.substring(0,2)}</div>}
        </div>
        <div>
          <div className="font-semibold">{team.name}</div>
          <div className="text-sm text-secondaryText">Players: {team.players.length}</div>
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={onEdit} className="px-3 py-1 rounded bg-slate-700">Edit</button>
        <button onClick={onManagePlayers} className="px-3 py-1 rounded bg-slate-700">Players</button>
        <button onClick={onRemove} className="px-3 py-1 rounded bg-red-600">Remove</button>
      </div>
    </div>
  )
}
