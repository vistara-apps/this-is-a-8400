import React from 'react'
import { Loader2, AlertTriangle, CheckCircle, Camera, RotateCcw } from 'lucide-react'

const ScannerCard = ({ variant = 'default', result, message, onNewScan, onRetry }) => {
  if (variant === 'loading') {
    return (
      <div className="p-4">
        <div className="card text-center space-y-6">
          <div className="w-32 h-32 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
            <Loader2 className="w-16 h-16 text-primary animate-spin" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Analyzing Image</h3>
            <p className="text-gray-600 mt-1">{message || 'Please wait...'}</p>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'error') {
    return (
      <div className="p-4">
        <div className="card text-center space-y-6">
          <div className="w-32 h-32 mx-auto bg-red-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-16 h-16 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-900">Scan Failed</h3>
            <p className="text-red-700 mt-1">{message}</p>
          </div>
          <button onClick={onRetry} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (variant === 'success' && result) {
    const hasAllergens = result.allergenFlags.length > 0
    const hasCrossContamination = result.crossContaminationWarnings.length > 0

    return (
      <div className="p-4 space-y-4">
        {/* Result Header */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
              hasAllergens || hasCrossContamination ? 'bg-red-100' : 'bg-green-100'
            }`}>
              {hasAllergens || hasCrossContamination ? (
                <AlertTriangle className="w-6 h-6 text-red-600" />
              ) : (
                <CheckCircle className="w-6 h-6 text-green-600" />
              )}
            </div>
            <div>
              <h3 className={`text-lg font-semibold ${
                hasAllergens || hasCrossContamination ? 'text-red-900' : 'text-green-900'
              }`}>
                {hasAllergens || hasCrossContamination ? 'Allergens Detected!' : 'Safe to Consume'}
              </h3>
              <p className="text-gray-600 text-sm">
                {result.detectedIngredients.length} ingredients analyzed
              </p>
            </div>
          </div>
          
          {result.imageUrl && (
            <img 
              src={result.imageUrl} 
              alt="Scanned food label" 
              className="w-full h-48 object-cover rounded-md mb-4"
            />
          )}
        </div>

        {/* Allergen Warnings */}
        {hasAllergens && (
          <div className="card bg-red-50 border-red-200">
            <h4 className="font-medium text-red-900 mb-3 flex items-center">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Allergen Alert
            </h4>
            <div className="space-y-2">
              {result.allergenFlags.map((allergen, index) => (
                <div key={index} className="pill-allergen">
                  {allergen}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cross-Contamination Warnings */}
        {hasCrossContamination && (
          <div className="card bg-yellow-50 border-yellow-200">
            <h4 className="font-medium text-yellow-900 mb-3 flex items-center">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Cross-Contamination Warning
            </h4>
            <div className="space-y-2">
              {result.crossContaminationWarnings.map((warning, index) => (
                <p key={index} className="text-sm text-yellow-800">
                  {warning}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Safe Ingredients */}
        {result.safeIngredients.length > 0 && (
          <div className="card">
            <h4 className="font-medium text-gray-900 mb-3">Safe Ingredients</h4>
            <div className="flex flex-wrap gap-2">
              {result.safeIngredients.slice(0, 6).map((ingredient, index) => (
                <span key={index} className="pill-safe">
                  {ingredient}
                </span>
              ))}
              {result.safeIngredients.length > 6 && (
                <span className="pill-safe">
                  +{result.safeIngredients.length - 6} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* All Detected Ingredients */}
        <div className="card">
          <h4 className="font-medium text-gray-900 mb-3">All Ingredients</h4>
          <div className="text-sm text-gray-700 leading-relaxed">
            {result.detectedIngredients.join(', ')}
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button 
            onClick={onNewScan}
            className="btn-primary flex-1 flex items-center justify-center space-x-2"
          >
            <Camera className="w-4 h-4" />
            <span>Scan Another</span>
          </button>
        </div>
      </div>
    )
  }

  return null
}

export default ScannerCard