import { fallbackAnalyzeMeal, fallbackGeneratePlan } from './fallbackAnalyzer.js';

const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:8080';

export async function healthCheck() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/health`);
    return await res.json();
  } catch (e) {
    return null;
  }
}

export async function analyzeMeal(mealText, profile) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/analyze-meal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mealText, profile })
    });
    if (!res.ok) throw new Error('API Error');
    return await res.json();
  } catch (e) {
    console.error("Backend unavailable, using fallback", e);
    return fallbackAnalyzeMeal(mealText, profile);
  }
}

export async function generatePlan(profile) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/generate-plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile })
    });
    if (!res.ok) throw new Error('API Error');
    return await res.json();
  } catch (e) {
    console.error("Backend unavailable, using fallback", e);
    return fallbackGeneratePlan(profile);
  }
}

export async function generateRecipe(ingredients, profile) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/generate-recipe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredients, profile })
    });
    if (!res.ok) throw new Error('API Error');
    return await res.json();
  } catch (e) {
    console.error("Backend unavailable, using fallback", e);
    return {
        recipeName: "Quick Healthy Bowl",
        prepTime: "15 mins",
        ingredientsList: ["Your ingredients", "Olive oil", "Salt and pepper"],
        instructions: ["Chop all ingredients into bite-sized pieces.", "Toss with olive oil, salt, and pepper.", "Pan-fry or roast until golden.", "Serve warm and enjoy your healthy meal!"],
        healthBenefit: "Rich in essential nutrients.",
        source: "fallback"
    };
  }
}
