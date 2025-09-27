import OpenAI from 'openai'

// Initialize OpenAI with environment variables
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const analyzeIngredients = async (ingredients, userProfile) => {
  try {
    // For demo purposes, we'll simulate AI analysis
    // In production, this would make an actual API call to analyze ingredients
    
    const userAllergensAndIntolerances = [
      ...(userProfile.allergies || []),
      ...(userProfile.intolerances || [])
    ]

    // Simulate ingredient analysis
    const allergenFlags = []
    const crossContaminationWarnings = []
    const safeIngredients = []

    ingredients.forEach(ingredient => {
      const lowerIngredient = ingredient.toLowerCase()
      let isAllergen = false

      // Check for direct allergen matches
      userAllergensAndIntolerances.forEach(allergen => {
        const lowerAllergen = allergen.toLowerCase()
        if (lowerIngredient.includes(lowerAllergen) || 
            lowerIngredient.includes(lowerAllergen.replace(/s$/, '')) ||
            (lowerAllergen.includes('wheat') && lowerIngredient.includes('flour')) ||
            (lowerAllergen.includes('milk') && (lowerIngredient.includes('dairy') || lowerIngredient.includes('whey'))) ||
            (lowerAllergen.includes('tree nuts') && (lowerIngredient.includes('almond') || lowerIngredient.includes('walnut')))) {
          allergenFlags.push(`${allergen} (found in: ${ingredient})`)
          isAllergen = true
        }
      })

      if (!isAllergen) {
        safeIngredients.push(ingredient)
      }
    })

    // Check for cross-contamination warnings
    if (userAllergensAndIntolerances.includes('Peanuts') || userAllergensAndIntolerances.includes('Tree Nuts')) {
      if (ingredients.some(ing => ing.toLowerCase().includes('facility') || ing.toLowerCase().includes('equipment'))) {
        crossContaminationWarnings.push('May contain nuts - processed in facility that also processes nuts')
      }
    }

    // Use AI for more sophisticated analysis in production
    if (import.meta.env.VITE_OPENAI_API_KEY && import.meta.env.VITE_OPENAI_API_KEY !== 'demo-key') {
      try {
        const prompt = `
          Analyze these ingredients for allergens and safety based on the user's profile:
          
          User Allergies: ${userProfile.allergies?.join(', ') || 'None'}
          User Intolerances: ${userProfile.intolerances?.join(', ') || 'None'}
          User Dietary Preferences: ${userProfile.dietaryPreferences?.join(', ') || 'None'}
          
          Ingredients: ${ingredients.join(', ')}
          
          Please identify:
          1. Any allergens that match the user's profile
          2. Potential cross-contamination risks
          3. Ingredients that are safe for this user
          
          Respond in JSON format with: allergenFlags, crossContaminationWarnings, safeIngredients, overallSafety
        `

        const response = await openai.chat.completions.create({
          model: 'google/gemini-2.0-flash-001',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 1000
        })

        const aiAnalysis = JSON.parse(response.choices[0].message.content)
        return aiAnalysis
      } catch (aiError) {
        console.warn('AI analysis failed, using fallback logic:', aiError)
      }
    }

    // Fallback analysis result
    return {
      allergenFlags: allergenFlags,
      crossContaminationWarnings: crossContaminationWarnings,
      safeIngredients: safeIngredients,
      overallSafety: allergenFlags.length === 0 ? 'safe' : 'warning'
    }

  } catch (error) {
    console.error('Ingredient analysis error:', error)
    throw new Error('Failed to analyze ingredients')
  }
}