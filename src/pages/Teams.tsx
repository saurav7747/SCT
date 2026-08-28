import React from 'react'

export default function Teams(){
  return (
    <div className="space-y-4">
      <div className="bg-card p-4 rounded-xl">
        <h2 className="text-lg font-semibold">Teams</h2>
        <p className="text-secondaryText mt-2">Add and manage teams and players.</p>
        <div className="mt-4">
          <button className="bg-accent text-white px-4 py-2 rounded-lg">+ Add Team</button>
        </div>
      </div>
    </div>
  )
}
