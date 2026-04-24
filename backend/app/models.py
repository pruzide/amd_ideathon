from pydantic import BaseModel
from typing import List, Optional

class ProfileModel(BaseModel):
    name: str
    age: int
    gender: str
    heightCm: float
    weightKg: float
    goal: str
    dietPreference: str
    allergies: List[str]
    budget: str
    activityLevel: str
    medicalContext: str
    mealTimingPreference: str

class AnalyzeMealRequest(BaseModel):
    mealText: str
    profile: ProfileModel

class GeneratePlanRequest(BaseModel):
    profile: ProfileModel

class GenerateRecipeRequest(BaseModel):
    ingredients: str
    profile: ProfileModel

class MacrosModel(BaseModel):
    protein: str
    carbs: str
    fat: str

class AnalyzeMealResponse(BaseModel):
    healthScore: int
    estimatedCalories: int
    macros: MacrosModel
    pros: List[str]
    concerns: List[str]
    swaps: List[str]
    personalizedAdvice: str
    warnings: List[str]
    source: str

class MealPlanResponse(BaseModel):
    breakfast: str
    lunch: str
    dinner: str
    snack: str
    hydrationTip: str
    habitTip: str
    source: str

class GenerateRecipeResponse(BaseModel):
    recipeName: str
    prepTime: str
    ingredientsList: List[str]
    instructions: List[str]
    healthBenefit: str
    source: str

class HealthResponse(BaseModel):
    status: str
    service: str
    backend: str
