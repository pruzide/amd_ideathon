def fallback_generate_plan(profile: dict) -> dict:
    goal = profile.get("goal", "").lower()
    diet = profile.get("dietPreference", "").lower()
    allergies = profile.get("allergies", [])
    budget = profile.get("budget", "medium").lower()

    breakfast = "Oats with fruits"
    lunch = "Roti, Dal, Sabzi, Salad"
    dinner = "Light vegetable soup and grilled paneer/tofu"
    snack = "Roasted chana or fruit"

    if budget == "low":
        breakfast = "Poha or Upma"
        dinner = "Dal and Rice"
    
    if diet == "vegetarian":
        lunch = "Dal, 2 rotis, sabzi, salad"
        dinner = "Paneer or tofu bowl with vegetables"
    elif diet == "vegan":
        lunch = "Lentils, roti, mixed vegetables"
        dinner = "Tofu stir fry with quinoa or brown rice"

    if goal == "muscle gain":
        breakfast += " and protein source (eggs/paneer)"
        lunch += " (extra portion of dal/chicken)"
    
    if "nuts" in allergies:
        snack = "Fruit salad (no nuts)"

    return {
        "breakfast": breakfast,
        "lunch": lunch,
        "dinner": dinner,
        "snack": snack,
        "hydrationTip": "Drink at least 8 glasses of water today.",
        "habitTip": "Try to eat without looking at a screen.",
        "source": "fallback"
    }
