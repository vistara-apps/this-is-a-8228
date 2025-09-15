import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    id: '1',
    email: 'user@example.com',
    householdSize: 2,
    preferences: ['vegetarian', 'quick-meals'],
    subscriptionTier: 'free'
  },
  pantryItems: [
    {
      id: '1',
      name: 'Tomatoes',
      quantity: 5,
      unit: 'pieces',
      category: 'vegetables',
      addedDate: '2024-01-15',
      expiryDate: '2024-01-22',
      daysToExpiry: 3
    },
    {
      id: '2',
      name: 'Chicken Breast',
      quantity: 2,
      unit: 'lbs',
      category: 'meat',
      addedDate: '2024-01-16',
      expiryDate: '2024-01-21',
      daysToExpiry: 2
    },
    {
      id: '3',
      name: 'Rice',
      quantity: 1,
      unit: 'bag',
      category: 'grains',
      addedDate: '2024-01-10',
      expiryDate: '2024-06-10',
      daysToExpiry: 150
    }
  ],
  mealPlans: [
    {
      id: '1',
      name: 'This Week',
      startDate: '2024-01-20',
      endDate: '2024-01-26',
      meals: [
        {
          id: '1',
          day: 'Monday',
          mealType: 'dinner',
          recipeName: 'Chicken Stir Fry',
          ingredients: ['Chicken Breast', 'Rice', 'Vegetables']
        },
        {
          id: '2',
          day: 'Tuesday',
          mealType: 'dinner',
          recipeName: 'Tomato Pasta',
          ingredients: ['Tomatoes', 'Pasta', 'Garlic']
        }
      ]
    }
  ],
  shoppingList: [
    { id: '1', name: 'Pasta', quantity: 1, unit: 'box', checked: false },
    { id: '2', name: 'Garlic', quantity: 3, unit: 'cloves', checked: false },
    { id: '3', name: 'Onions', quantity: 2, unit: 'pieces', checked: false }
  ],
  recipes: [
    {
      id: '1',
      name: 'Chicken Stir Fry',
      prepTime: 15,
      cookTime: 20,
      ingredients: ['2 lbs Chicken Breast', '1 cup Rice', '2 cups Mixed Vegetables'],
      instructions: ['Cook rice according to package directions', 'Cut chicken into strips', 'Stir fry chicken and vegetables', 'Serve over rice'],
      dietaryTags: ['protein-rich', 'gluten-free']
    },
    {
      id: '2',
      name: 'Tomato Pasta',
      prepTime: 10,
      cookTime: 15,
      ingredients: ['5 Tomatoes', '1 box Pasta', '3 cloves Garlic'],
      instructions: ['Boil pasta', 'Sauté garlic', 'Add chopped tomatoes', 'Combine with pasta'],
      dietaryTags: ['vegetarian', 'quick']
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_PANTRY_ITEMS':
      return {
        ...state,
        pantryItems: [...state.pantryItems, ...action.payload]
      }
    case 'UPDATE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.map(item =>
          item.id === action.payload.id ? { ...item, ...action.payload.updates } : item
        )
      }
    case 'REMOVE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.filter(item => item.id !== action.payload)
      }
    case 'UPDATE_SHOPPING_LIST':
      return {
        ...state,
        shoppingList: action.payload
      }
    case 'ADD_MEAL_PLAN':
      return {
        ...state,
        mealPlans: [...state.mealPlans, action.payload]
      }
    case 'ADD_RECIPE':
      return {
        ...state,
        recipes: [...state.recipes, action.payload]
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Calculate days to expiry for all items
  useEffect(() => {
    const today = new Date()
    const updatedItems = state.pantryItems.map(item => {
      const expiryDate = new Date(item.expiryDate)
      const timeDiff = expiryDate.getTime() - today.getTime()
      const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24))
      return { ...item, daysToExpiry: daysDiff }
    })
    
    if (JSON.stringify(updatedItems) !== JSON.stringify(state.pantryItems)) {
      dispatch({ type: 'UPDATE_PANTRY_ITEMS', payload: updatedItems })
    }
  }, [state.pantryItems])

  const value = {
    state,
    dispatch,
    // Helper functions
    addPantryItems: (items) => dispatch({ type: 'ADD_PANTRY_ITEMS', payload: items }),
    updatePantryItem: (id, updates) => dispatch({ type: 'UPDATE_PANTRY_ITEM', payload: { id, updates } }),
    removePantryItem: (id) => dispatch({ type: 'REMOVE_PANTRY_ITEM', payload: id }),
    updateShoppingList: (list) => dispatch({ type: 'UPDATE_SHOPPING_LIST', payload: list }),
    addMealPlan: (plan) => dispatch({ type: 'ADD_MEAL_PLAN', payload: plan }),
    addRecipe: (recipe) => dispatch({ type: 'ADD_RECIPE', payload: recipe })
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}