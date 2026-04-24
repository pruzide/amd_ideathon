def fallback_generate_recipe(ingredients: str, profile: dict) -> dict:
    return {
        "recipeName": "Quick Healthy Bowl",
        "prepTime": "15 mins",
        "ingredientsList": ["Your ingredients", "Olive oil", "Salt and pepper", "Lemon juice"],
        "instructions": [
            "Chop all ingredients into bite-sized pieces.",
            "Toss with olive oil, salt, and pepper.",
            "Pan-fry or roast until golden.",
            "Serve warm and enjoy your healthy meal!"
        ],
        "healthBenefit": "Rich in essential nutrients and customized for your diet.",
        "source": "fallback"
    }

def fallback_analyze_meal(meal_text: str, profile: dict) -> dict:
    meal_lower = meal_text.lower()
    score = 70
    pros = []
    concerns = []
    warnings = []
    swaps = []
    advice = ""

    allergies = profile.get("allergies", [])
    if isinstance(allergies, list):
        for allergy in allergies:
            if allergy != "none" and allergy.lower() in meal_lower:
                warnings.append(f"HIGH PRIORITY ALLERGY WARNING: Meal contains {allergy}.")
                score -= 20

    diet = profile.get("dietPreference", "").lower()
    if diet == "vegetarian" and any(x in meal_lower for x in ["chicken", "fish", "meat"]):
        warnings.append("Meal contains non-vegetarian items.")
    if diet == "vegan" and any(x in meal_lower for x in ["dairy", "paneer", "curd", "milk", "egg", "meat"]):
        warnings.append("Meal contains non-vegan items.")

    positive_words = ["dal", "lentils", "paneer", "tofu", "egg", "chicken", "fish", "curd", "yogurt", "salad", "vegetables", "fruits", "oats", "sprouts", "roti", "brown rice", "quinoa", "grilled", "boiled", "roasted"]
    for word in positive_words:
        if word in meal_lower:
            pros.append(f"Contains healthy item: {word}")
            score += 4
            if word in ["dal", "paneer", "tofu", "egg", "chicken", "fish"]:
                score += 4

    negative_words = ["samosa", "pakora", "fries", "burger", "pizza", "fried", "chips", "cola", "soda", "sugar", "sweets", "dessert", "cake", "pastry", "maida", "creamy", "butter", "excess oil"]
    for word in negative_words:
        if word in meal_lower:
            concerns.append(f"Contains unhealthy item: {word}")
            if word in ["fried", "chips", "fries", "samosa", "pakora", "creamy", "butter"]:
                score -= 15
                swaps.append(f"Swap {word} with baked/roasted alternatives.")
            elif word in ["sugar", "cola", "soda", "sweets", "dessert", "cake", "pastry"]:
                score -= 12
                swaps.append(f"Swap {word} with natural fruits or stevia.")
            elif word in ["maida", "burger", "pizza"]:
                score -= 8
                swaps.append(f"Swap {word} with whole grain options.")

    medical = profile.get("medicalContext", "").lower()
    goal = profile.get("goal", "").lower()

    if "diabetes" in medical and any(x in meal_lower for x in ["sugar", "cola", "sweets", "rice", "maida"]):
        warnings.append("Diabetic Warning: High sugar/refined carb content.")
        score -= 15
    if "hypertension" in medical and any(x in meal_lower for x in ["chips", "processed", "namkeen", "pickle"]):
        warnings.append("Hypertension Warning: High sodium content.")
        score -= 10
    if "high cholesterol" in medical and any(x in meal_lower for x in ["fried", "butter", "cream"]):
        warnings.append("Cholesterol Warning: High saturated fat.")
        score -= 10

    if goal == "weight loss" and any(x in meal_lower for x in ["fried", "sugar", "samosa", "burger", "pizza"]):
        advice = "Portion control recommended. Try lighter meals."
    if goal == "muscle gain" and not any(x in meal_lower for x in ["paneer", "tofu", "egg", "chicken", "dal", "fish"]):
        advice = "Suggest adding more protein to support muscle gain."

    score = max(0, min(100, int(score)))
    calories = 400
    if "samosa" in meal_lower: calories += 250
    if "chai" in meal_lower: calories += 120
    if "burger" in meal_lower: calories += 500
    if "pizza" in meal_lower: calories += 600

    return {
        "healthScore": score,
        "estimatedCalories": calories,
        "macros": {"protein": "18g", "carbs": "65g", "fat": "22g"},
        "pros": pros[:3],
        "concerns": concerns[:3],
        "swaps": swaps[:3],
        "personalizedAdvice": advice or "Keep a balanced diet and stay hydrated.",
        "warnings": warnings[:3],
        "source": "fallback"
    }
