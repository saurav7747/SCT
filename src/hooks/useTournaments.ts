import React from 'react'
import { Tournament } from '../types/models'
import { getAllTournaments, saveTournament } from '../storage/localStorage'

export function useTournaments(){
  const [tournaments, setTournaments] = React.useState<Tournament[]>(() => getAllTournaments())

  React.useEffect(()=>{
    const onStorage = (e: StorageEvent) =>{
      if(e.key === 'sct:tournaments'){
        setTournaments(getAllTournaments())
      }
    }
    window.addEventListener('storage', onStorage)
    return ()=> window.removeEventListener('storage', onStorage)
  }, [])

  function addOrUpdate(t: Tournament){
    saveTournament(t)
    setTournaments(getAllTournaments())
  }

  function refresh(){
    setTournaments(getAllTournaments())
  }

  return { tournaments, addOrUpdate, refresh }
}
