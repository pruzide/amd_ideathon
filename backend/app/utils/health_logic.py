def calculate_bmi(weight_kg: float, height_cm: float) -> float:
    if height_cm <= 0: return 0
    return round(weight_kg / ((height_cm / 100) ** 2), 1)

def get_bmi_category(bmi: float) -> str:
    if bmi < 18.5: return "Underweight"
    if 18.5 <= bmi <= 24.9: return "Normal"
    if 25 <= bmi <= 29.9: return "Overweight"
    return "Obese"

def calculate_calorie_target(profile: dict) -> int:
    gender = profile.get("gender", "other").lower()
    activity = profile.get("activityLevel", "sedentary").lower()
    goal = profile.get("goal", "balanced diet").lower()

    calories = 2000
    if gender == "female": calories = 1800
    elif gender == "male": calories = 2200

    if activity == "sedentary": calories -= 200
    elif activity == "moderate": calories += 150
    elif activity == "active": calories += 300

    if goal == "weight loss": calories -= 400
    elif goal == "muscle gain": calories += 300
    elif goal == "diabetes friendly": calories -= 100
    elif goal == "heart healthy": calories -= 100

    return max(1200, calories)
