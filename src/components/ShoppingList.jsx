import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Plus, Trash2, Check, ShoppingCart, Lightbulb } from 'lucide-react'

const ShoppingList = () => {
  const { state, updateShoppingList } = useApp()
  const [newItem, setNewItem] = useState({ name: '', quantity: 1, unit: 'pieces' })
  const [showSuggestions, setShowSuggestions] = useState(false)

  const units = ['pieces', 'lbs', 'oz', 'cups', 'gallon', 'loaf', 'bag', 'box']

  const addItem = (e) => {
    e.preventDefault()
    if (!newItem.name.trim()) return

    const item = {
      id: `shopping-${Date.now()}`,
      ...newItem,
      checked: false
    }

    updateShoppingList([...state.shoppingList, item])
    setNewItem({ name: '', quantity: 1, unit: 'pieces' })
  }

  const toggleItem = (id) => {
    const updatedList = state.shoppingList.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    )
    updateShoppingList(updatedList)
  }

  const removeItem = (id) => {
    const updatedList = state.shoppingList.filter(item => item.id !== id)
    updateShoppingList(updatedList)
  }

  const generateSmartSuggestions = () => {
    // Get ingredients from planned meals that aren't in pantry
    const plannedIngredients = state.mealPlans.flatMap(plan => 
      plan.meals.flatMap(meal => meal.ingredients)
    )
    
    const pantryItems = state.pantryItems.map(item => item.name.toLowerCase())
    const currentShoppingItems = state.shoppingList.map(item => item.name.toLowerCase())
    
    const suggestions = plannedIngredients
      .filter(ingredient => 
        !pantryItems.includes(ingredient.toLowerCase()) &&
        !currentShoppingItems.includes(ingredient.toLowerCase())
      )
      .slice(0, 5) // Limit to 5 suggestions
      .map((ingredient, index) => ({
        id: `suggestion-${index}`,
        name: ingredient,
        quantity: 1,
        unit: 'pieces',
        checked: false
      }))

    if (suggestions.length > 0) {
      updateShoppingList([...state.shoppingList, ...suggestions])
    }
  }

  const completedItems = state.shoppingList.filter(item => item.checked)
  const pendingItems = state.shoppingList.filter(item => !item.checked)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Shopping List</h2>
          <p className="text-slate-600 mt-1">Plan your grocery shopping with smart suggestions</p>
        </div>
        <button
          onClick={generateSmartSuggestions}
          className="btn-secondary flex items-center space-x-2"
        >
          <Lightbulb className="w-5 h-5" />
          <span>Smart Suggestions</span>
        </button>
      </div>

      {/* Add New Item */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Add New Item</h3>
        <form onSubmit={addItem} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Item name..."
              value={newItem.name}
              onChange={(e) => setNewItem({...newItem, name: e.target.value})}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="w-24">
            <input
              type="number"
              min="0.1"
              step="0.1"
              value={newItem.quantity}
              onChange={(e) => setNewItem({...newItem, quantity: parseFloat(e.target.value)})}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="w-28">
            <select
              value={newItem.unit}
              onChange={(e) => setNewItem({...newItem, unit: e.target.value})}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {units.map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="btn-primary flex items-center space-x-2 px-6"
          >
            <Plus className="w-5 h-5" />
            <span>Add</span>
          </button>
        </form>
      </div>

      {/* Shopping List Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Items */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">To Buy</h3>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
              {pendingItems.length} items
            </span>
          </div>
          
          {pendingItems.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">No items to buy!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-5 h-5 border-2 border-slate-300 rounded hover:border-blue-500 transition-colors"
                    />
                    <div>
                      <span className="font-medium text-slate-900">{item.name}</span>
                      <span className="text-slate-600 ml-2">
                        {item.quantity} {item.unit}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Completed Items */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Completed</h3>
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
              {completedItems.length} items
            </span>
          </div>
          
          {completedItems.length === 0 ? (
            <div className="text-center py-8">
              <Check className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">No completed items yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {completedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-5 h-5 bg-green-500 border-2 border-green-500 rounded flex items-center justify-center"
                    >
                      <Check className="w-3 h-3 text-white" />
                    </button>
                    <div>
                      <span className="font-medium text-slate-900 line-through opacity-60">
                        {item.name}
                      </span>
                      <span className="text-slate-600 ml-2 opacity-60">
                        {item.quantity} {item.unit}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Shopping Summary */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Shopping Summary</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{pendingItems.length}</div>
            <div className="text-sm text-slate-600">Items to Buy</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{completedItems.length}</div>
            <div className="text-sm text-slate-600">Items Completed</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {Math.round((completedItems.length / Math.max(state.shoppingList.length, 1)) * 100)}%
            </div>
            <div className="text-sm text-slate-600">Progress</div>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Shopping Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p className="text-slate-600">Use smart suggestions to add ingredients for your meal plans</p>
          </div>
          <div className="flex space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p className="text-slate-600">Check your pantry before shopping to avoid duplicates</p>
          </div>
          <div className="flex space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p className="text-slate-600">Organize your list by store sections for efficient shopping</p>
          </div>
          <div className="flex space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p className="text-slate-600">Buy ingredients that are expiring soon first</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShoppingList