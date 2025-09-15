import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { X, Sparkles, Loader, Clock, Users, ChefHat } from 'lucide-react'

const AIRecipeGenerator = ({ onClose, onRecipeGenerated }) => {
  const { state } = useApp()
  const [preferences, setPreferences] = useState({
    mealType: 'dinner',
    cuisineType: 'any',
    dietaryRestrictions: [],
    cookingTime: 30,
    servings: 4,
    skillLevel: 'beginner'
  })
  const [generatedRecipe, setGeneratedRecipe] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const cuisineTypes = [
    'any', 'italian', 'mexican', 'asian', 'mediterranean', 'american', 'indian', 'french'
  ]

  const dietaryOptions = [
    'vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'low-carb', 'keto'
  ]

  const skillLevels = ['beginner', 'intermediate', 'advanced']

  const toggleDietaryRestriction = (restriction) => {
    setPreferences(prev => ({
      ...prev,
      dietaryRestrictions: prev.dietaryRestrictions.includes(restriction)
        ? prev.dietaryRestrictions.filter(r => r !== restriction)
        : [...prev.dietaryRestrictions, restriction]
    }))
  }

  const generateRecipe = async () => {
    setIsGenerating(true)
    
    // Get available ingredients
    const availableIngredients = state.pantryItems
      .filter(item => item.daysToExpiry > 0)
      .map(item => item.name)

    // Simulate AI recipe generation
    setTimeout(() => {
      const recipe = {
        id: `recipe-${Date.now()}`,
        name: generateRecipeName(),
        description: 'A delicious recipe generated from your pantry ingredients.',
        ingredients: generateIngredientsList(availableIngredients),
        instructions: generateInstructions(),
        prepTime: Math.max(5, preferences.cookingTime * 0.3),
        cookTime: preferences.cookingTime,
        servings: preferences.servings,
        dietaryTags: preferences.dietaryRestrictions,
        skillLevel: preferences.skillLevel,
        cuisineType: preferences.cuisineType
      }
      
      setGeneratedRecipe(recipe)
      setIsGenerating(false)
    }, 3000)
  }

  const generateRecipeName = () => {
    const adjectives = ['Delicious', 'Savory', 'Hearty', 'Fresh', 'Crispy', 'Creamy']
    const dishes = ['Stir Fry', 'Pasta', 'Salad', 'Soup', 'Casserole', 'Bowl']
    
    const adjective = adjectives[Math.floor(Math.random() * adjectives.length)]
    const dish = dishes[Math.floor(Math.random() * dishes.length)]
    
    return `${adjective} ${dish}`
  }

  const generateIngredientsList = (availableIngredients) => {
    const selectedIngredients = availableIngredients.slice(0, Math.min(6, availableIngredients.length))
    const additionalIngredients = ['Salt', 'Pepper', 'Olive Oil', 'Garlic']
    
    return [...selectedIngredients, ...additionalIngredients.slice(0, 2)]
  }

  const generateInstructions = () => {
    return [
      'Prepare all ingredients by washing and chopping as needed.',
      'Heat oil in a large pan over medium heat.',
      'Add aromatics and cook until fragrant.',
      'Add main ingredients and cook according to recipe timing.',
      'Season with salt and pepper to taste.',
      'Serve hot and enjoy your meal!'
    ]
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-screen overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">AI Recipe Generator</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {!generatedRecipe ? (
            <div className="space-y-6">
              {/* Available Ingredients */}
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Available Ingredients</h3>
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex flex-wrap gap-2">
                    {state.pantryItems.filter(item => item.daysToExpiry > 0).map((item) => (
                      <span
                        key={item.id}
                        className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                  {state.pantryItems.filter(item => item.daysToExpiry > 0).length === 0 && (
                    <p className="text-slate-500">No fresh ingredients available</p>
                  )}
                </div>
              </div>

              {/* Preferences */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Meal Type</label>
                  <select
                    value={preferences.mealType}
                    onChange={(e) => setPreferences({...preferences, mealType: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snack">Snack</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Cuisine Type</label>
                  <select
                    value={preferences.cuisineType}
                    onChange={(e) => setPreferences({...preferences, cuisineType: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {cuisineTypes.map(cuisine => (
                      <option key={cuisine} value={cuisine}>
                        {cuisine === 'any' ? 'Any Cuisine' : cuisine.charAt(0).toUpperCase() + cuisine.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Cooking Time (minutes)</label>
                  <input
                    type="number"
                    min="5"
                    max="180"
                    value={preferences.cookingTime}
                    onChange={(e) => setPreferences({...preferences, cookingTime: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Servings</label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={preferences.servings}
                    onChange={(e) => setPreferences({...preferences, servings: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Skill Level</label>
                  <select
                    value={preferences.skillLevel}
                    onChange={(e) => setPreferences({...preferences, skillLevel: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {skillLevels.map(level => (
                      <option key={level} value={level}>
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dietary Restrictions */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Dietary Restrictions</label>
                <div className="flex flex-wrap gap-2">
                  {dietaryOptions.map(option => (
                    <button
                      key={option}
                      onClick={() => toggleDietaryRestriction(option)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        preferences.dietaryRestrictions.includes(option)
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <div className="flex justify-end pt-4">
                <button
                  onClick={generateRecipe}
                  disabled={isGenerating || state.pantryItems.filter(item => item.daysToExpiry > 0).length === 0}
                  className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      <span>Generating Recipe...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Generate Recipe</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Generated Recipe */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{generatedRecipe.name}</h3>
                <p className="text-slate-600 mb-4">{generatedRecipe.description}</p>
                
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span>{generatedRecipe.prepTime + generatedRecipe.cookTime} minutes</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4 text-slate-500" />
                    <span>{generatedRecipe.servings} servings</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ChefHat className="w-4 h-4 text-slate-500" />
                    <span className="capitalize">{generatedRecipe.skillLevel}</span>
                  </div>
                </div>
              </div>

              {/* Ingredients */}
              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-3">Ingredients</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {generatedRecipe.ingredients.map((ingredient, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>{ingredient}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructions */}
              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-3">Instructions</h4>
                <ol className="space-y-3">
                  {generatedRecipe.instructions.map((instruction, index) => (
                    <li key={index} className="flex space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <span className="text-slate-700">{instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Tags */}
              {generatedRecipe.dietaryTags.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 mb-3">Dietary Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {generatedRecipe.dietaryTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex justify-between pt-4 border-t">
                <button
                  onClick={() => setGeneratedRecipe(null)}
                  className="btn-secondary"
                >
                  Generate Another
                </button>
                <button
                  onClick={() => onRecipeGenerated(generatedRecipe)}
                  className="btn-primary"
                >
                  Save Recipe
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AIRecipeGenerator