import React from 'react'

export default function BottomNav({route, onChange}:{route:string,onChange:(r:any)=>void}){
  const items = [
    { key: 'dashboard', label: 'Home' },
    { key: 'tournaments', label: 'Tournaments' },
    { key: 'teams', label: 'Teams' },
    { key: 'fixtures', label: 'Fixtures' },
    { key: 'live', label: 'Live' },
    { key: 'stats', label: 'Stats' },
    { key: 'settings', label: 'More' }
  ]

  return (
    <nav className="bg-card p-2 border-t border-slate-700">
      <div className="max-w-xl mx-auto flex justify-between">
        {items.map(i => (
          <button key={i.key} onClick={()=>onChange(i.key)} className={`flex-1 p-2 rounded-lg text-center text-sm ${route===i.key? 'bg-slate-600' : 'bg-transparent'}`}>
            {i.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
