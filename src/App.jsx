import React, { useState } from 'react'
import { AppProvider } from './context/AppContext'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ReceiptScanner from './components/ReceiptScanner'
import PantryManager from './components/PantryManager'
import MealPlanner from './components/MealPlanner'
import ShoppingList from './components/ShoppingList'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'scanner':
        return <ReceiptScanner />
      case 'pantry':
        return <PantryManager />
      case 'meals':
        return <MealPlanner />
      case 'shopping':
        return <ShoppingList />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-50">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="container mx-auto px-4 py-6 max-w-6xl">
          {renderActiveComponent()}
        </main>
      </div>
    </AppProvider>
  )
}

export default App