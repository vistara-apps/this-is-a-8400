import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user-1',
    email: 'user@example.com',
    subscriptionStatus: 'free',
    allergies: [],
    intolerances: [],
    dietaryPreferences: []
  })

  const [scanHistory, setScanHistory] = useState([])

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('allergysan-user')
    const savedHistory = localStorage.getItem('allergysan-history')
    
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    
    if (savedHistory) {
      setScanHistory(JSON.parse(savedHistory))
    }
  }, [])

  // Save user data to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('allergysan-user', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    localStorage.setItem('allergysan-history', JSON.stringify(scanHistory))
  }, [scanHistory])

  const updateUserProfile = (updates) => {
    setUser(prev => ({ ...prev, ...updates }))
  }

  const addScanToHistory = (scan) => {
    const newScan = {
      scanId: `scan-${Date.now()}`,
      userId: user.userId,
      timestamp: new Date().toISOString(),
      ...scan
    }
    setScanHistory(prev => [newScan, ...prev])
  }

  return (
    <UserContext.Provider value={{
      user,
      scanHistory,
      updateUserProfile,
      addScanToHistory
    }}>
      {children}
    </UserContext.Provider>
  )
}