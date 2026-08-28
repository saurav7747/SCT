import React from 'react'

export default function Fixtures({ onNavigate }:{ onNavigate?:(r:string)=>void }){
  return (
    <div className="space-y-4">
      <div className="bg-card p-4 rounded-xl">
        <h2 className="text-lg font-semibold">Fixtures</h2>
        <p className="text-secondaryText mt-2">Generate and review fixtures.</p>
        <div className="mt-4">
          <button onClick={()=>onNavigate?.('matchfixing')} className="bg-accent text-white px-4 py-2 rounded-lg">Open Match Fixing</button>
        </div>
      </div>
    </div>
  )
}
