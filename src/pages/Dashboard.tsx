import React from 'react'

export default function Dashboard(){
  return (
    <div className="space-y-4">
      <div className="bg-card p-4 rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold">No tournament created yet.</h2>
        <p className="text-secondaryText mt-2">Create a tournament to get started.</p>
        <div className="mt-4">
          <button className="bg-accent text-white px-4 py-2 rounded-lg">Create Tournament</button>
        </div>
      </div>

      <div className="bg-card p-4 rounded-xl shadow-sm">
        <h3 className="font-medium">Quick Actions</h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button className="bg-slate-700 text-primaryText p-3 rounded-lg">Teams</button>
          <button className="bg-slate-700 text-primaryText p-3 rounded-lg">Fixtures</button>
          <button className="bg-slate-700 text-primaryText p-3 rounded-lg">Live Match</button>
          <button className="bg-slate-700 text-primaryText p-3 rounded-lg">Export</button>
        </div>
      </div>
    </div>
  )
}
