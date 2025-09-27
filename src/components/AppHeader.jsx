import React from 'react'
import { Camera, User, History, ArrowLeft } from 'lucide-react'

const AppHeader = ({ currentView, onViewChange }) => {
  const getTitle = () => {
    switch (currentView) {
      case 'scanner': return 'AllergyScan'
      case 'profile': return 'Allergen Profile'
      case 'history': return 'Scan History'
      default: return 'AllergyScan'
    }
  }

  return (
    <header className="bg-surface border-b border-gray-200 px-4 py-3 sticky top-0 z-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {currentView !== 'scanner' && (
            <button 
              onClick={() => onViewChange('scanner')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
          )}
          <h1 className="text-xl font-semibold text-gray-900">{getTitle()}</h1>
        </div>
        
        <nav className="flex items-center space-x-2">
          <button 
            onClick={() => onViewChange('scanner')}
            className={`p-2 rounded-full transition-colors ${
              currentView === 'scanner' ? 'bg-primary text-white' : 'hover:bg-gray-100 text-gray-600'
            }`}
          >
            <Camera className="w-5 h-5" />
          </button>
          
          <button 
            onClick={() => onViewChange('profile')}
            className={`p-2 rounded-full transition-colors ${
              currentView === 'profile' ? 'bg-primary text-white' : 'hover:bg-gray-100 text-gray-600'
            }`}
          >
            <User className="w-5 h-5" />
          </button>
          
          <button 
            onClick={() => onViewChange('history')}
            className={`p-2 rounded-full transition-colors ${
              currentView === 'history' ? 'bg-primary text-white' : 'hover:bg-gray-100 text-gray-600'
            }`}
          >
            <History className="w-5 h-5" />
          </button>
        </nav>
      </div>
    </header>
  )
}

export default AppHeader