import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Camera, Upload, Check, X, Loader } from 'lucide-react'

const ReceiptScanner = () => {
  const { addPantryItems } = useApp()
  const [isScanning, setIsScanning] = useState(false)
  const [scannedItems, setScannedItems] = useState([])
  const [showResults, setShowResults] = useState(false)

  // Mock OCR results for demonstration
  const mockScanResults = [
    { name: 'Milk', quantity: 1, unit: 'gallon', category: 'dairy', price: 3.99 },
    { name: 'Bread', quantity: 1, unit: 'loaf', category: 'grains', price: 2.49 },
    { name: 'Bananas', quantity: 6, unit: 'pieces', category: 'fruits', price: 1.99 },
    { name: 'Ground Beef', quantity: 1, unit: 'lb', category: 'meat', price: 5.99 },
    { name: 'Yogurt', quantity: 4, unit: 'cups', category: 'dairy', price: 4.99 }
  ]

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      simulateScan()
    }
  }

  const simulateScan = () => {
    setIsScanning(true)
    setShowResults(false)
    
    // Simulate OCR processing time
    setTimeout(() => {
      const itemsWithIds = mockScanResults.map((item, index) => ({
        ...item,
        id: `scanned-${Date.now()}-${index}`,
        addedDate: new Date().toISOString().split('T')[0],
        expiryDate: getEstimatedExpiryDate(item.category),
        selected: true
      }))
      
      setScannedItems(itemsWithIds)
      setIsScanning(false)
      setShowResults(true)
    }, 2000)
  }

  const getEstimatedExpiryDate = (category) => {
    const today = new Date()
    const daysToAdd = {
      'dairy': 7,
      'meat': 3,
      'fruits': 5,
      'vegetables': 7,
      'grains': 30
    }
    
    const expiryDate = new Date(today)
    expiryDate.setDate(today.getDate() + (daysToAdd[category] || 14))
    return expiryDate.toISOString().split('T')[0]
  }

  const toggleItemSelection = (id) => {
    setScannedItems(items =>
      items.map(item =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    )
  }

  const updateItemDetails = (id, field, value) => {
    setScannedItems(items =>
      items.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    )
  }

  const confirmItems = () => {
    const selectedItems = scannedItems.filter(item => item.selected)
    if (selectedItems.length > 0) {
      addPantryItems(selectedItems)
      setShowResults(false)
      setScannedItems([])
      alert(`Added ${selectedItems.length} items to your pantry!`)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Receipt Scanner</h2>
        <p className="text-slate-600">Upload a photo of your grocery receipt to automatically add items to your pantry</p>
      </div>

      {!showResults && !isScanning && (
        <div className="card p-8">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Camera className="w-12 h-12 text-white" />
            </div>
            
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Scan Your Receipt</h3>
            <p className="text-slate-600 mb-6">Take a photo or upload an image of your grocery receipt</p>
            
            <div className="space-y-4">
              <label className="btn-primary cursor-pointer inline-flex items-center space-x-2">
                <Upload className="w-5 h-5" />
                <span>Upload Receipt Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              
              <div className="text-sm text-slate-500">
                Supported formats: JPG, PNG, PDF
              </div>
            </div>
          </div>
        </div>
      )}

      {isScanning && (
        <div className="card p-8 text-center">
          <Loader className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Processing Receipt...</h3>
          <p className="text-slate-600">We're extracting items from your receipt using AI</p>
        </div>
      )}

      {showResults && (
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-slate-900">Review Scanned Items</h3>
              <div className="text-sm text-slate-600">
                {scannedItems.filter(item => item.selected).length} of {scannedItems.length} selected
              </div>
            </div>
            
            <div className="space-y-4">
              {scannedItems.map((item) => (
                <div key={item.id} className={`border rounded-lg p-4 transition-all duration-200 ${
                  item.selected ? 'border-blue-200 bg-blue-50' : 'border-slate-200 bg-white'
                }`}>
                  <div className="flex items-start space-x-4">
                    <button
                      onClick={() => toggleItemSelection(item.id)}
                      className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        item.selected 
                          ? 'bg-blue-500 border-blue-500' 
                          : 'border-slate-300 hover:border-blue-300'
                      }`}
                    >
                      {item.selected && <Check className="w-3 h-3 text-white" />}
                    </button>
                    
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Item Name</label>
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => updateItemDetails(item.id, 'name', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItemDetails(item.id, 'quantity', parseFloat(e.target.value))}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Unit</label>
                        <select
                          value={item.unit}
                          onChange={(e) => updateItemDetails(item.id, 'unit', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="pieces">pieces</option>
                          <option value="lbs">lbs</option>
                          <option value="oz">oz</option>
                          <option value="cups">cups</option>
                          <option value="gallon">gallon</option>
                          <option value="loaf">loaf</option>
                          <option value="bag">bag</option>
                          <option value="box">box</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Expiry Date</label>
                        <input
                          type="date"
                          value={item.expiryDate}
                          onChange={(e) => updateItemDetails(item.id, 'expiryDate', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex justify-between items-center mt-6 pt-6 border-t">
              <button
                onClick={() => setShowResults(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={confirmItems}
                disabled={scannedItems.filter(item => item.selected).length === 0}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add {scannedItems.filter(item => item.selected).length} Items to Pantry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Tips for Better Scanning</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p className="text-slate-600">Ensure the receipt is well-lit and flat</p>
          </div>
          <div className="flex space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p className="text-slate-600">Avoid shadows and glare on the receipt</p>
          </div>
          <div className="flex space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p className="text-slate-600">Include the entire receipt in the photo</p>
          </div>
          <div className="flex space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p className="text-slate-600">Review extracted items before adding</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReceiptScanner