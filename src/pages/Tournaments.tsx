import React from 'react'

export default function Tournaments(){
  return (
    <div className="space-y-4">
      <div className="bg-card p-4 rounded-xl">
        <h2 className="text-lg font-semibold">Tournaments</h2>
        <p className="text-secondaryText mt-2">Create and manage tournaments.</p>
        <div className="mt-4">
          <button className="bg-accent text-white px-4 py-2 rounded-lg">+ Create Tournament</button>
        </div>
      </div>
    </div>
  )
}
