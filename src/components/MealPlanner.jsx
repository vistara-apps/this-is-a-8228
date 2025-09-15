import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Calendar, ChefHat, Clock, Users, Sparkles, RefreshCw } from 'lucide-react'
import AIRecipeGenerator from './AIRecipeGenerator'

const MealPlanner = () => {
  const { state, addMealPlan, addRecipe } = useApp()
  const [selectedWeek, setSelectedWeek] = useState(0)
  const [showGenerator, setShowGenerator] = useState(false)
  const [generatingPlan, setGeneratingPlan] = useState(false)

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const mealTypes = ['breakfast', 'lunch', 'dinner']

  const currentMealPlan = state.mealPlans[selectedWeek] || {
    meals: []
  }

  const getMealForDay = (day, mealType) => {
    return currentMealPlan.meals.find(meal => 
      meal.day === day && meal.mealType === mealType
    )
  }

  const generateAIMealPlan = async () => {
    setGeneratingPlan(true)
    
    // Simulate AI meal plan generation
    setTimeout(() => {
      const newMealPlan = {
        id: `plan-${Date.now()}`,
        name: 'AI Generated Plan',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        meals: generateMealsFromPantry()
      }
      
      addMealPlan(newMealPlan)
      setGeneratingPlan(false)
    }, 2000)
  }

  const generateMealsFromPantry = () => {
    const availableIngredients = state.pantryItems.map(item => item.name)
    const meals = []
    
    // Simple meal generation logic based on available ingredients
    daysOfWeek.forEach((day, dayIndex) => {
      mealTypes.forEach(mealType => {
        const meal = {
          id: `meal-${Date.now()}-${dayIndex}-${mealType}`,
          day,
          mealType,
          recipeName: getSuggestedRecipe(availableIngredients, mealType),
          ingredients: availableIngredients.slice(0, 3) // Use first 3 ingredients as example
        }
        meals.push(meal)
      })
    })
    
    return meals
  }

  const getSuggestedRecipe = (ingredients, mealType) => {
    const recipes = {
      breakfast: ['Scrambled Eggs', 'Pancakes', 'Oatmeal', 'Toast with Avocado'],
      lunch: ['Chicken Salad', 'Soup', 'Sandwich', 'Rice Bowl'],
      dinner: ['Stir Fry', 'Pasta', 'Grilled Chicken', 'Vegetable Curry']
    }
    
    const mealRecipes = recipes[mealType] || recipes.dinner
    return mealRecipes[Math.floor(Math.random() * mealRecipes.length)]
  }

  const getMealTypeIcon = (mealType) => {
    const icons = {
      breakfast: '🍳',
      lunch: '🥪',
      dinner: '🍽️'
    }
    return icons[mealType] || '🍽️'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Meal Planner</h2>
          <p className="text-slate-600 mt-1">Plan your meals using ingredients from your pantry</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowGenerator(true)}
            className="btn-secondary flex items-center space-x-2"
          >
            <ChefHat className="w-5 h-5" />
            <span>Create Recipe</span>
          </button>
          <button
            onClick={generateAIMealPlan}
            disabled={generatingPlan}
            className="btn-primary flex items-center space-x-2"
          >
            {generatingPlan ? (
              <RefreshCw className="w-5 h-5 animate-spin" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
            <span>{generatingPlan ? 'Generating...' : 'AI Meal Plan'}</span>
          </button>
        </div>
      </div>

      {/* AI Recipe Generator Modal */}
      {showGenerator && (
        <AIRecipeGenerator
          onClose={() => setShowGenerator(false)}
          onRecipeGenerated={(recipe) => {
            addRecipe(recipe)
            setShowGenerator(false)
          }}
        />
      )}

      {/* Available Ingredients */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Available Ingredients</h3>
        <div className="flex flex-wrap gap-2">
          {state.pantryItems.map((item) => (
            <span
              key={item.id}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                item.daysToExpiry <= 3 
                  ? 'bg-orange-100 text-orange-800' 
                  : 'bg-green-100 text-green-800'
              }`}
            >
              {item.name} ({item.quantity} {item.unit})
              {item.daysToExpiry <= 3 && ' ⚠️'}
            </span>
          ))}
          {state.pantryItems.length === 0 && (
            <p className="text-slate-500">No ingredients in pantry. Add some items first!</p>
          )}
        </div>
      </div>

      {/* Weekly Meal Plan */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-900">Weekly Meal Plan</h3>
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-slate-400" />
            <span className="text-sm text-slate-600">Week of {new Date().toLocaleDateString()}</span>
          </div>
        </div>

        {currentMealPlan.meals.length === 0 ? (
          <div className="text-center py-12">
            <ChefHat className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No meal plan yet</h3>
            <p className="text-slate-600 mb-6">Generate an AI-powered meal plan based on your pantry items</p>
            <button
              onClick={generateAIMealPlan}
              disabled={generatingPlan}
              className="btn-primary flex items-center space-x-2 mx-auto"
            >
              {generatingPlan ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
              <span>{generatingPlan ? 'Generating Plan...' : 'Generate Meal Plan'}</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-full">
              <thead>
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-slate-900">Day</th>
                  {mealTypes.map(mealType => (
                    <th key={mealType} className="text-left py-3 px-4 font-semibold text-slate-900 capitalize">
                      {mealType}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {daysOfWeek.map((day) => (
                  <tr key={day} className="hover:bg-slate-50">
                    <td className="py-4 px-4 font-medium text-slate-900">{day}</td>
                    {mealTypes.map(mealType => {
                      const meal = getMealForDay(day, mealType)
                      return (
                        <td key={mealType} className="py-4 px-4">
                          {meal ? (
                            <div className="bg-blue-50 rounded-lg p-3">
                              <div className="flex items-center space-x-2 mb-1">
                                <span>{getMealTypeIcon(mealType)}</span>
                                <span className="font-medium text-slate-900">{meal.recipeName}</span>
                              </div>
                              <div className="text-xs text-slate-600">
                                {meal.ingredients.slice(0, 2).join(', ')}
                                {meal.ingredients.length > 2 && ` +${meal.ingredients.length - 2} more`}
                              </div>
                            </div>
                          ) : (
                            <div className="text-center py-6 border-2 border-dashed border-slate-200 rounded-lg">
                              <span className="text-slate-400 text-sm">No meal planned</span>
                            </div>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Suggested Recipes */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Suggested Recipes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {state.recipes.map((recipe) => (
            <div key={recipe.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-semibold text-slate-900">{recipe.name}</h4>
                <div className="flex items-center space-x-1 text-sm text-slate-500">
                  <Clock className="w-4 h-4" />
                  <span>{recipe.prepTime + recipe.cookTime}m</span>
                </div>
              </div>
              
              <p className="text-sm text-slate-600 mb-3">
                {recipe.ingredients.slice(0, 3).join(', ')}
                {recipe.ingredients.length > 3 && '...'}
              </p>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {recipe.dietaryTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <button className="w-full btn-secondary text-sm py-2">
                Add to Meal Plan
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Meal Plan Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-slate-900">{currentMealPlan.meals.length}</div>
          <div className="text-sm text-slate-600">Planned Meals</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-green-600">
            {state.pantryItems.filter(item => 
              currentMealPlan.meals.some(meal => 
                meal.ingredients.includes(item.name)
              )
            ).length}
          </div>
          <div className="text-sm text-slate-600">Ingredients Used</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{state.recipes.length}</div>
          <div className="text-sm text-slate-600">Available Recipes</div>
        </div>
      </div>
    </div>
  )
}

export default MealPlanner