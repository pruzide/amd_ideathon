import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../backend')))

from app.utils.health_logic import calculate_bmi, get_bmi_category, calculate_calorie_target
from app.services.fallback_analyzer import fallback_analyze_meal
from app.services.meal_planner import fallback_generate_plan

def test_bmi_calculation():
    assert calculate_bmi(70, 170) == 24.2

def test_bmi_category():
    assert get_bmi_category(24.2) == "Normal"
    assert get_bmi_category(30) == "Obese"

def test_calorie_target():
    profile = {"gender": "male", "activityLevel": "sedentary", "goal": "weight loss"}
    assert calculate_calorie_target(profile) == 1600

def test_allergy_detection():
    profile = {"allergies": ["nuts"], "dietPreference": "vegetarian", "goal": "balanced diet", "medicalContext": "none", "budget": "low", "activityLevel": "moderate"}
    res = fallback_analyze_meal("mixed nuts and jelly", profile)
    assert any("allergy" in w.lower() for w in res["warnings"])

def test_meal_score_clamped():
    profile = {"allergies": [], "dietPreference": "vegetarian", "goal": "balanced diet", "medicalContext": "none", "budget": "low", "activityLevel": "moderate"}
    res = fallback_analyze_meal("sugar sugar sugar sugar samosa samosa", profile)
    assert res["healthScore"] >= 0 and res["healthScore"] <= 100

def test_vegetarian_plan_no_chicken():
    profile = {"dietPreference": "vegetarian", "goal": "weight loss", "budget": "low", "allergies": []}
    plan = fallback_generate_plan(profile)
    assert "chicken" not in plan["lunch"].lower()
