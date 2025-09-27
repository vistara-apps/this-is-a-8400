import React, { useState } from 'react'
import { useUser } from '../contexts/UserContext'
import { Plus, X, Save } from 'lucide-react'

const ProfileForm = () => {
  const { user, updateUserProfile } = useUser()
  const [allergies, setAllergies] = useState(user.allergies || [])
  const [intolerances, setIntolerances] = useState(user.intolerances || [])
  const [dietaryPreferences, setDietaryPreferences] = useState(user.dietaryPreferences || [])
  const [newAllergen, setNewAllergen] = useState('')
  const [newIntolerance, setNewIntolerance] = useState('')
  const [newPreference, setNewPreference] = useState('')

  const commonAllergens = [
    'Peanuts', 'Tree Nuts', 'Milk', 'Eggs', 'Soy', 'Wheat/Gluten', 
    'Fish', 'Shellfish', 'Sesame', 'Sulfites'
  ]

  const commonIntolerances = [
    'Lactose', 'Gluten', 'Fructose', 'Histamine', 'FODMAPs'
  ]

  const commonPreferences = [
    'Vegetarian', 'Vegan', 'Kosher', 'Halal', 'Organic', 'Non-GMO'
  ]

  const addItem = (item, list, setter, input, inputSetter) => {
    if (item.trim() && !list.includes(item.trim())) {
      setter([...list, item.trim()])
      inputSetter('')
    }
  }

  const removeItem = (item, list, setter) => {
    setter(list.filter(i => i !== item))
  }

  const handleSave = () => {
    updateUserProfile({
      allergies,
      intolerances,
      dietaryPreferences
    })
    // Show success message or navigate back
    alert('Profile saved successfully!')
  }

  return (
    <div className="p-4 space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-gray-900">
          Allergen Profile
        </h2>
        <p className="text-gray-600">
          Customize your dietary restrictions and preferences
        </p>
      </div>

      {/* Allergies Section */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Allergies</h3>
        
        {/* Current allergies */}
        {allergies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {allergies.map((allergy) => (
              <span key={allergy} className="pill-allergen flex items-center space-x-2">
                <span>{allergy}</span>
                <button 
                  onClick={() => removeItem(allergy, allergies, setAllergies)}
                  className="hover:bg-red-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Common allergens */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-700">Common allergens:</p>
          <div className="flex flex-wrap gap-2">
            {commonAllergens.filter(a => !allergies.includes(a)).map((allergen) => (
              <button
                key={allergen}
                onClick={() => addItem(allergen, allergies, setAllergies, '', () => {})}
                className="pill bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              >
                <Plus className="w-3 h-3 mr-1" />
                {allergen}
              </button>
            ))}
          </div>
        </div>

        {/* Custom allergen input */}
        <div className="mt-4 flex space-x-2">
          <input
            type="text"
            value={newAllergen}
            onChange={(e) => setNewAllergen(e.target.value)}
            placeholder="Add custom allergen"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            onKeyPress={(e) => e.key === 'Enter' && addItem(newAllergen, allergies, setAllergies, newAllergen, setNewAllergen)}
          />
          <button
            onClick={() => addItem(newAllergen, allergies, setAllergies, newAllergen, setNewAllergen)}
            className="btn-primary px-4"
          >
            Add
          </button>
        </div>
      </div>

      {/* Intolerances Section */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Intolerances</h3>
        
        {intolerances.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {intolerances.map((intolerance) => (
              <span key={intolerance} className="pill-allergen flex items-center space-x-2">
                <span>{intolerance}</span>
                <button 
                  onClick={() => removeItem(intolerance, intolerances, setIntolerances)}
                  className="hover:bg-red-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-700">Common intolerances:</p>
          <div className="flex flex-wrap gap-2">
            {commonIntolerances.filter(i => !intolerances.includes(i)).map((intolerance) => (
              <button
                key={intolerance}
                onClick={() => addItem(intolerance, intolerances, setIntolerances, '', () => {})}
                className="pill bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              >
                <Plus className="w-3 h-3 mr-1" />
                {intolerance}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex space-x-2">
          <input
            type="text"
            value={newIntolerance}
            onChange={(e) => setNewIntolerance(e.target.value)}
            placeholder="Add custom intolerance"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            onKeyPress={(e) => e.key === 'Enter' && addItem(newIntolerance, intolerances, setIntolerances, newIntolerance, setNewIntolerance)}
          />
          <button
            onClick={() => addItem(newIntolerance, intolerances, setIntolerances, newIntolerance, setNewIntolerance)}
            className="btn-primary px-4"
          >
            Add
          </button>
        </div>
      </div>

      {/* Dietary Preferences Section */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Dietary Preferences</h3>
        
        {dietaryPreferences.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {dietaryPreferences.map((preference) => (
              <span key={preference} className="pill-preference flex items-center space-x-2">
                <span>{preference}</span>
                <button 
                  onClick={() => removeItem(preference, dietaryPreferences, setDietaryPreferences)}
                  className="hover:bg-blue-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-700">Common preferences:</p>
          <div className="flex flex-wrap gap-2">
            {commonPreferences.filter(p => !dietaryPreferences.includes(p)).map((preference) => (
              <button
                key={preference}
                onClick={() => addItem(preference, dietaryPreferences, setDietaryPreferences, '', () => {})}
                className="pill bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              >
                <Plus className="w-3 h-3 mr-1" />
                {preference}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex space-x-2">
          <input
            type="text"
            value={newPreference}
            onChange={(e) => setNewPreference(e.target.value)}
            placeholder="Add custom preference"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            onKeyPress={(e) => e.key === 'Enter' && addItem(newPreference, dietaryPreferences, setDietaryPreferences, newPreference, setNewPreference)}
          />
          <button
            onClick={() => addItem(newPreference, dietaryPreferences, setDietaryPreferences, newPreference, setNewPreference)}
            className="btn-primary px-4"
          >
            Add
          </button>
        </div>
      </div>

      {/* Save Button */}
      <button 
        onClick={handleSave}
        className="btn-primary w-full flex items-center justify-center space-x-2"
      >
        <Save className="w-4 h-4" />
        <span>Save Profile</span>
      </button>
    </div>
  )
}

export default ProfileForm