import React, { useState, useEffect } from 'react'
import { Team } from '../types/models'
import { getAllTournaments, saveTournament } from '../storage/localStorage'
import TeamCard from '../components/TeamCard'
import AddTeamModal from '../components/AddTeamModal'

export default function Teams({ onNavigate }:{ onNavigate?:(r:string)=>void }){
  const [tournaments, setTournaments] = useState(() => getAllTournaments())
  const [activeTournamentId, setActiveTournamentId] = useState<string | null>(()=>{
    try{ return localStorage.getItem('sct:activeTournament') }catch{ return null }
  })
  const [showAdd, setShowAdd] = useState(false)

  useEffect(()=>{
    const onStorage = (e: StorageEvent) =>{
      if(e.key === 'sct:tournaments') setTournaments(getAllTournaments())
    }
    window.addEventListener('storage', onStorage)
    return ()=> window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(()=>{
    localStorage.setItem('sct:activeTournament', activeTournamentId ?? '')
  }, [activeTournamentId])

  const activeTournament = tournaments.find(t=>t.id === activeTournamentId) ?? tournaments[0]

  useEffect(()=>{
    if(!activeTournament && tournaments.length > 0){
      setActiveTournamentId(tournaments[0].id)
    }
    setTournaments(getAllTournaments())
  }, [tournaments.length])

  function removeTeam(teamId: string){
    if(!activeTournament) return
    if(!confirm('Remove team? This cannot be undone.')) return
    activeTournament.teams = activeTournament.teams.filter(t=>t.id !== teamId)
    saveTournament(activeTournament)
    setTournaments(getAllTournaments())
  }

  function editTeam(teamId:string){
    alert('Edit team not implemented yet')
  }

  function managePlayers(teamId:string){
    alert('Manage players view not implemented yet')
  }

  return (
    <div className="space-y-4">
      <div className="bg-card p-4 rounded-xl">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold">Teams</h2>
            <p className="text-secondaryText mt-1">Add and manage teams and players.</p>
          </div>
          <div>
            <button onClick={()=>setShowAdd(true)} className="bg-accent text-white px-4 py-2 rounded-lg">+ Add Team</button>
          </div>
        </div>

        <div className="mt-4">
          {tournaments.length === 0 && (
            <div className="p-3 bg-slate-800 rounded">
              <div className="text-secondaryText">No tournaments found. Create one first.</div>
              <div className="mt-2">
                <button onClick={()=>onNavigate?.('tournaments')} className="px-3 py-2 rounded bg-accent text-white">Create Tournament</button>
              </div>
            </div>
          )}

          {tournaments.length > 0 && (
            <div className="mt-3 space-y-3">
              <div>
                <label className="text-sm text-secondaryText">Active Tournament</label>
                <select className="w-full p-2 mt-1 rounded bg-slate-800" value={activeTournament?.id ?? ''} onChange={e=>setActiveTournamentId(e.target.value)}>
                  {tournaments.map(t=> <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>

              <div className="mt-3 space-y-2">
                {(!activeTournament || activeTournament.teams.length === 0) && <div className="text-secondaryText">No teams added yet.</div>}
                {activeTournament && activeTournament.teams.map((team: Team)=> (
                  <TeamCard key={team.id} team={team} onEdit={()=>editTeam(team.id)} onManagePlayers={()=>managePlayers(team.id)} onRemove={()=>removeTeam(team.id)} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <AddTeamModal isOpen={showAdd} onClose={()=>{ setShowAdd(false); setTimeout(()=>{ setTournaments(getAllTournaments()) }, 200) }} tournamentId={activeTournament?.id ?? ''} />
    </div>
  )
}
