import os
import json
import google.generativeai as genai

def _get_gemini_model():
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key or api_key == "your_gemini_api_key_here":
        return None
    try:
        genai.configure(api_key=api_key)
        return genai.GenerativeModel('gemini-1.5-flash')
    except Exception as e:
        print("Gemini setup error:", e)
        return None

def gemini_generate_recipe(ingredients: str, profile: dict) -> dict:
    model = _get_gemini_model()
    if not model:
        return None
    prompt = f"""
    Generate a healthy recipe using these ingredients: {ingredients}.
    User Profile: {json.dumps(profile)}
    Ensure it aligns with their diet, allergies, and goals.

    Return STRICTLY JSON format with these exact keys:
    {{
      "recipeName": "string",
      "prepTime": "string",
      "ingredientsList": ["string"],
      "instructions": ["string"],
      "healthBenefit": "string"
    }}
    Do not add any markdown formatting like ```json or anything. Just the raw JSON.
    """
    try:
        response = model.generate_content(prompt)
        text = response.text.replace('```json', '').replace('```', '').strip()
        data = json.loads(text)
        data["source"] = "gemini"
        return data
    except Exception as e:
        print("Gemini recipe error:", e)
        return None

def gemini_analyze_meal(meal_text: str, profile: dict) -> dict:
    model = _get_gemini_model()
    if not model:
        return None
    prompt = f"""
    Analyze the following meal based on this user profile.
    Meal: {meal_text}
    User Profile: {json.dumps(profile)}

    Return STRICTLY JSON format with these exact keys:
    {{
      "healthScore": number (0-100),
      "estimatedCalories": number,
      "macros": {{
        "protein": "string",
        "carbs": "string",
        "fat": "string"
      }},
      "pros": ["string"],
      "concerns": ["string"],
      "swaps": ["string"],
      "personalizedAdvice": "string",
      "warnings": ["string"]
    }}
    Do not add any markdown formatting like ```json or anything. Just the raw JSON.
    """
    try:
        response = model.generate_content(prompt)
        text = response.text.replace('```json', '').replace('```', '').strip()
        data = json.loads(text)
        data["source"] = "gemini"
        return data
    except Exception as e:
        print("Gemini analyze error:", e)
        return None

def gemini_generate_plan(profile: dict) -> dict:
    model = _get_gemini_model()
    if not model:
        return None
    prompt = f"""
    Generate a 1-day meal plan based on this user profile.
    User Profile: {json.dumps(profile)}

    Return STRICTLY JSON format with these exact keys:
    {{
      "breakfast": "string",
      "lunch": "string",
      "dinner": "string",
      "snack": "string",
      "hydrationTip": "string",
      "habitTip": "string"
    }}
    Do not add any markdown formatting like ```json or anything. Just the raw JSON.
    """
    try:
        response = model.generate_content(prompt)
        text = response.text.replace('```json', '').replace('```', '').strip()
        data = json.loads(text)
        data["source"] = "gemini"
        return data
    except Exception as e:
        print("Gemini plan error:", e)
        return None
