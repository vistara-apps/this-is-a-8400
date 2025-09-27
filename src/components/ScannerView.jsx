import React, { useState, useRef } from 'react'
import { Camera, Upload, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import ScannerCard from './ScannerCard'
import { analyzeIngredients } from '../services/aiService'

const ScannerView = () => {
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState(null)
  const [error, setError] = useState(null)
  const fileInputRef = useRef(null)
  const { user, addScanToHistory } = useUser()

  const handleImageCapture = async (file) => {
    if (!file) return

    setIsScanning(true)
    setError(null)
    setScanResult(null)

    try {
      // Create image URL for display
      const imageUrl = URL.createObjectURL(file)
      
      // Simulate OCR text extraction (in real app, this would use an OCR service)
      const mockIngredients = [
        'enriched wheat flour', 'sugar', 'vegetable oil', 'salt', 
        'baking powder', 'natural flavors', 'soy lecithin', 'milk powder',
        'eggs', 'peanuts', 'tree nuts (almonds)'
      ]

      // Analyze ingredients using AI
      const analysis = await analyzeIngredients(mockIngredients, user)

      const result = {
        imageUrl,
        detectedIngredients: mockIngredients,
        allergenFlags: analysis.allergenFlags,
        crossContaminationWarnings: analysis.crossContaminationWarnings,
        safeIngredients: analysis.safeIngredients,
        overallSafety: analysis.overallSafety
      }

      setScanResult(result)
      addScanToHistory(result)

    } catch (err) {
      setError('Failed to analyze the image. Please try again.')
      console.error('Scan error:', err)
    } finally {
      setIsScanning(false)
    }
  }

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file) {
      handleImageCapture(file)
    }
  }

  const triggerFileSelect = () => {
    fileInputRef.current?.click()
  }

  const startNewScan = () => {
    setScanResult(null)
    setError(null)
  }

  if (scanResult) {
    return (
      <ScannerCard 
        result={scanResult} 
        onNewScan={startNewScan}
        variant="success"
      />
    )
  }

  if (isScanning) {
    return (
      <ScannerCard 
        variant="loading"
        message="Analyzing ingredients..."
      />
    )
  }

  if (error) {
    return (
      <ScannerCard 
        variant="error"
        message={error}
        onRetry={startNewScan}
      />
    )
  }

  return (
    <div className="p-4 space-y-6">
      {/* Welcome Message */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-gray-900">
          Scan Food Labels
        </h2>
        <p className="text-gray-600">
          Take a photo of ingredient lists to check for allergens
        </p>
      </div>

      {/* Profile Status */}
      {user.allergies.length === 0 && user.intolerances.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-yellow-800">Set up your profile</h3>
              <p className="text-sm text-yellow-700 mt-1">
                Add your allergies and dietary preferences for personalized scanning.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Current Allergies */}
      {(user.allergies.length > 0 || user.intolerances.length > 0) && (
        <div className="card">
          <h3 className="font-medium text-gray-900 mb-3">Scanning for:</h3>
          <div className="flex flex-wrap gap-2">
            {user.allergies.map((allergy) => (
              <span key={allergy} className="pill-allergen">
                {allergy}
              </span>
            ))}
            {user.intolerances.map((intolerance) => (
              <span key={intolerance} className="pill-allergen">
                {intolerance}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Scanner Interface */}
      <div className="card text-center space-y-6">
        <div className="w-32 h-32 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
          <Camera className="w-16 h-16 text-gray-400" />
        </div>

        <div className="space-y-4">
          <button 
            onClick={triggerFileSelect}
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <Camera className="w-5 h-5" />
            <span>Take Photo</span>
          </button>

          <button 
            onClick={triggerFileSelect}
            className="btn-secondary w-full flex items-center justify-center space-x-2"
          >
            <Upload className="w-5 h-5" />
            <span>Upload Image</span>
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-2">Tips for best results:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Ensure good lighting</li>
          <li>• Keep the camera steady</li>
          <li>• Capture the entire ingredient list</li>
          <li>• Avoid glare and shadows</li>
        </ul>
      </div>
    </div>
  )
}

export default ScannerView