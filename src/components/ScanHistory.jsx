import React from 'react'
import { useUser } from '../contexts/UserContext'
import { AlertTriangle, CheckCircle, Clock, Trash2 } from 'lucide-react'

const ScanHistory = () => {
  const { scanHistory } = useUser()

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const getSafetyStatus = (scan) => {
    const hasAllergens = scan.allergenFlags?.length > 0
    const hasCrossContamination = scan.crossContaminationWarnings?.length > 0
    
    if (hasAllergens || hasCrossContamination) {
      return { status: 'warning', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-100' }
    }
    return { status: 'safe', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' }
  }

  if (scanHistory.length === 0) {
    return (
      <div className="p-4">
        <div className="card text-center space-y-4">
          <div className="w-32 h-32 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
            <Clock className="w-16 h-16 text-gray-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">No Scans Yet</h3>
            <p className="text-gray-600 mt-1">
              Your scan history will appear here after you start scanning food labels.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-4">
      <div className="text-center space-y-2 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          Scan History
        </h2>
        <p className="text-gray-600">
          {scanHistory.length} scan{scanHistory.length !== 1 ? 's' : ''} completed
        </p>
      </div>

      {scanHistory.map((scan) => {
        const safety = getSafetyStatus(scan)
        const SafetyIcon = safety.icon

        return (
          <div key={scan.scanId} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start space-x-3">
              {/* Safety Icon */}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${safety.bg}`}>
                <SafetyIcon className={`w-5 h-5 ${safety.color}`} />
              </div>

              {/* Scan Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`font-medium ${
                    safety.status === 'warning' ? 'text-red-900' : 'text-green-900'
                  }`}>
                    {safety.status === 'warning' ? 'Allergens Detected' : 'Safe to Consume'}
                  </h3>
                  <span className="text-xs text-gray-500">
                    {formatDate(scan.timestamp)}
                  </span>
                </div>

                {/* Allergen Flags */}
                {scan.allergenFlags?.length > 0 && (
                  <div className="mb-3">
                    <p className="text-sm text-red-700 mb-1">Allergens found:</p>
                    <div className="flex flex-wrap gap-1">
                      {scan.allergenFlags.map((allergen, index) => (
                        <span key={index} className="pill-allergen text-xs">
                          {allergen}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Ingredients Preview */}
                <div className="text-sm text-gray-600">
                  <p className="font-medium mb-1">
                    {scan.detectedIngredients?.length || 0} ingredients analyzed
                  </p>
                  {scan.detectedIngredients?.length > 0 && (
                    <p className="truncate">
                      {scan.detectedIngredients.slice(0, 3).join(', ')}
                      {scan.detectedIngredients.length > 3 && '...'}
                    </p>
                  )}
                </div>

                {/* Image Preview */}
                {scan.imageUrl && (
                  <div className="mt-3">
                    <img 
                      src={scan.imageUrl} 
                      alt="Scanned food label" 
                      className="w-full h-24 object-cover rounded-md"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ScanHistory