export function fallbackAnalyzeMeal(mealText, profile) {
  const mealLower = mealText.toLowerCase();
  let score = 70;
  let pros = [];
  let concerns = [];
  let warnings = [];
  let swaps = [];
  let advice = "Keep a balanced diet and stay hydrated.";

  const allergies = profile?.allergies || [];
  if (Array.isArray(allergies)) {
    allergies.forEach(allergy => {
      if (allergy !== "none" && mealLower.includes(allergy.toLowerCase())) {
        warnings.push(`HIGH PRIORITY ALLERGY WARNING: Meal contains ${allergy}.`);
        score -= 20;
      }
    });
  }

  const diet = (profile?.dietPreference || "").toLowerCase();
  if (diet === "vegetarian" && ["chicken", "fish", "meat"].some(x => mealLower.includes(x))) {
    warnings.push("Meal contains non-vegetarian items.");
  }
  if (diet === "vegan" && ["dairy", "paneer", "curd", "milk", "egg", "meat"].some(x => mealLower.includes(x))) {
    warnings.push("Meal contains non-vegan items.");
  }

  const positiveWords = ["dal", "lentils", "paneer", "tofu", "egg", "chicken", "fish", "curd", "yogurt", "salad", "vegetables", "fruits", "oats", "sprouts", "roti", "brown rice", "quinoa", "grilled", "boiled", "roasted"];
  positiveWords.forEach(word => {
    if (mealLower.includes(word)) {
      pros.push(`Contains healthy item: ${word}`);
      score += 4;
      if (["dal", "paneer", "tofu", "egg", "chicken", "fish"].includes(word)) score += 4;
    }
  });

  const negativeWords = ["samosa", "pakora", "fries", "burger", "pizza", "fried", "chips", "cola", "soda", "sugar", "sweets", "dessert", "cake", "pastry", "maida", "creamy", "butter", "excess oil"];
  negativeWords.forEach(word => {
    if (mealLower.includes(word)) {
      concerns.push(`Contains unhealthy item: ${word}`);
      if (["fried", "chips", "fries", "samosa", "pakora", "creamy", "butter"].includes(word)) {
        score -= 15;
        swaps.push(`Swap ${word} with baked/roasted alternatives.`);
      } else if (["sugar", "cola", "soda", "sweets", "dessert", "cake", "pastry"].includes(word)) {
        score -= 12;
        swaps.push(`Swap ${word} with natural fruits or stevia.`);
      } else if (["maida", "burger", "pizza"].includes(word)) {
        score -= 8;
        swaps.push(`Swap ${word} with whole grain options.`);
      }
    }
  });

  const medical = (profile?.medicalContext || "").toLowerCase();
  const goal = (profile?.goal || "").toLowerCase();

  if (medical.includes("diabetes") && ["sugar", "cola", "sweets", "rice", "maida"].some(x => mealLower.includes(x))) {
    warnings.push("Diabetic Warning: High sugar/refined carb content.");
    score -= 15;
  }
  if (medical.includes("hypertension") && ["chips", "processed", "namkeen", "pickle"].some(x => mealLower.includes(x))) {
    warnings.push("Hypertension Warning: High sodium content.");
    score -= 10;
  }
  if (medical.includes("high cholesterol") && ["fried", "butter", "cream"].some(x => mealLower.includes(x))) {
    warnings.push("Cholesterol Warning: High saturated fat.");
    score -= 10;
  }

  if (goal === "weight loss" && ["fried", "sugar", "samosa", "burger", "pizza"].some(x => mealLower.includes(x))) {
    advice = "Portion control recommended. Try lighter meals.";
  }
  if (goal === "muscle gain" && !["paneer", "tofu", "egg", "chicken", "dal", "fish"].some(x => mealLower.includes(x))) {
    advice = "Suggest adding more protein to support muscle gain.";
  }

  score = Math.max(0, Math.min(100, score));
  let calories = 400;
  if (mealLower.includes("samosa")) calories += 250;
  if (mealLower.includes("chai")) calories += 120;
  if (mealLower.includes("burger")) calories += 500;
  if (mealLower.includes("pizza")) calories += 600;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        healthScore: score,
        estimatedCalories: calories,
        macros: { protein: "18g", carbs: "65g", fat: "22g" },
        pros: pros.slice(0, 3),
        concerns: concerns.slice(0, 3),
        swaps: swaps.slice(0, 3),
        personalizedAdvice: advice,
        warnings: warnings.slice(0, 3),
        source: "fallback"
      });
    }, 500);
  });
}

export function fallbackGeneratePlan(profile) {
  return new Promise((resolve) => {
    const goal = (profile?.goal || "").toLowerCase();
    const diet = (profile?.dietPreference || "").toLowerCase();
    const budget = (profile?.budget || "medium").toLowerCase();
    const allergies = profile?.allergies || [];

    let breakfast = "Oats with fruits";
    let lunch = "Roti, Dal, Sabzi, Salad";
    let dinner = "Light vegetable soup and grilled paneer/tofu";
    let snack = "Roasted chana or fruit";

    if (budget === "low") {
      breakfast = "Poha or Upma";
      dinner = "Dal and Rice";
    }
    
    if (diet === "vegetarian") {
      lunch = "Dal, 2 rotis, sabzi, salad";
      dinner = "Paneer or tofu bowl with vegetables";
    } else if (diet === "vegan") {
      lunch = "Lentils, roti, mixed vegetables";
      dinner = "Tofu stir fry with quinoa or brown rice";
    }

    if (goal === "muscle gain") {
      breakfast += " and protein source (eggs/paneer)";
      lunch += " (extra portion of dal/chicken)";
    }
    
    if (allergies.includes("nuts")) {
      snack = "Fruit salad (no nuts)";
    }

    setTimeout(() => {
      resolve({
        breakfast,
        lunch,
        dinner,
        snack,
        hydrationTip: "Drink at least 8 glasses of water today.",
        habitTip: "Try to eat without looking at a screen.",
        source: "fallback"
      });
    }, 500);
  });
}
