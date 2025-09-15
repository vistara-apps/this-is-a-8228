import React from 'react'
import { useApp } from '../context/AppContext'
import { Clock, AlertTriangle, TrendingUp, Users } from 'lucide-react'

const Dashboard = () => {
  const { state } = useApp()
  
  const expiringItems = state.pantryItems.filter(item => item.daysToExpiry <= 7)
  const totalItems = state.pantryItems.length
  const upcomingMeals = state.mealPlans[0]?.meals || []
  
  const stats = [
    {
      title: 'Pantry Items',
      value: totalItems,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Expiring Soon',
      value: expiringItems.length,
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Planned Meals',
      value: upcomingMeals.length,
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Shopping Items',
      value: state.shoppingList.length,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-primary rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Welcome back to PantryPal!</h2>
        <p className="text-white/90">Your smart kitchen assistant is ready to help you plan meals and reduce food waste.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expiring Items */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Items Expiring Soon</h3>
            <AlertTriangle className="w-5 h-5 text-orange-500" />
          </div>
          {expiringItems.length === 0 ? (
            <p className="text-slate-500">No items expiring soon! 🎉</p>
          ) : (
            <div className="space-y-3">
              {expiringItems.slice(0, 3).map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div>
                    <p className="font-medium text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-600">{item.quantity} {item.unit}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${
                      item.daysToExpiry <= 1 ? 'text-red-600' : 
                      item.daysToExpiry <= 3 ? 'text-orange-600' : 'text-yellow-600'
                    }`}>
                      {item.daysToExpiry <= 0 ? 'Expired' : 
                       item.daysToExpiry === 1 ? '1 day left' : 
                       `${item.daysToExpiry} days left`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Meals */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Upcoming Meals</h3>
            <Clock className="w-5 h-5 text-green-500" />
          </div>
          {upcomingMeals.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-slate-500 mb-3">No meals planned yet</p>
              <button className="btn-primary text-sm">
                Create Meal Plan
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingMeals.slice(0, 3).map((meal) => (
                <div key={meal.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium text-slate-900">{meal.recipeName}</p>
                    <p className="text-sm text-slate-600">{meal.day} • {meal.mealType}</p>
                  </div>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button className="flex items-center justify-center space-x-2 p-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200">
            <span>Scan Receipt</span>
          </button>
          <button className="flex items-center justify-center space-x-2 p-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200">
            <span>Generate Meal Plan</span>
          </button>
          <button className="flex items-center justify-center space-x-2 p-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200">
            <span>Update Pantry</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard