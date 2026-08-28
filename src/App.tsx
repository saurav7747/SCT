import React from 'react'
import Dashboard from './pages/Dashboard'
import Tournaments from './pages/Tournaments'
import Teams from './pages/Teams'
import Fixtures from './pages/Fixtures'
import MatchFixing from './pages/MatchFixing'
import LiveMatches from './pages/LiveMatches'
import Statistics from './pages/Statistics'
import Settings from './pages/Settings'
import BottomNav from './components/BottomNav'

export default function App(){
  const [route, setRoute] = React.useState<'dashboard'|'tournaments'|'teams'|'fixtures'|'matchfixing'|'live'|'stats'|'settings'>('dashboard')

  const navigate = (r:'dashboard'|'tournaments'|'teams'|'fixtures'|'matchfixing'|'live'|'stats'|'settings')=> setRoute(r)

  return (
    <div className="min-h-screen flex flex-col bg-background text-primaryText">
      <header className="p-4 border-b border-slate-700">
        <h1 className="text-lg font-semibold">SCT SCORER</h1>
      </header>

      <main className="flex-1 p-4">
        {route === 'dashboard' && <Dashboard onNavigate={navigate as any} />}
        {route === 'tournaments' && <Tournaments onNavigate={navigate as any} />}
        {route === 'teams' && <Teams onNavigate={navigate as any} />}
        {route === 'fixtures' && <Fixtures onNavigate={navigate as any} />}
        {route === 'matchfixing' && <MatchFixing />}
        {route === 'live' && <LiveMatches onNavigate={navigate as any} />}
        {route === 'stats' && <Statistics onNavigate={navigate as any} />}
        {route === 'settings' && <Settings onNavigate={navigate as any} />}
      </main>

      <BottomNav route={route} onChange={setRoute} />
    </div>
  )
}
