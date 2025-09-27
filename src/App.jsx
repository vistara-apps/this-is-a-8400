import React, { useState, useEffect } from 'react'
import AppHeader from './components/AppHeader'
import ScannerView from './components/ScannerView'
import ProfileForm from './components/ProfileForm'
import ScanHistory from './components/ScanHistory'
import { UserProvider } from './contexts/UserContext'

function App() {
  const [currentView, setCurrentView] = useState('scanner')

  return (
    <UserProvider>
      <div className="min-h-screen bg-bg">
        <div className="max-w-md mx-auto bg-surface min-h-screen shadow-lg">
          <AppHeader 
            currentView={currentView} 
            onViewChange={setCurrentView} 
          />
          
          <main className="pb-20">
            {currentView === 'scanner' && <ScannerView />}
            {currentView === 'profile' && <ProfileForm />}
            {currentView === 'history' && <ScanHistory />}
          </main>
        </div>
      </div>
    </UserProvider>
  )
}

export default App