export function calculateBMI(weightKg, heightCm) {
  if (!weightKg || !heightCm) return 0;
  const heightM = heightCm / 100;
  return (weightKg / (heightM * heightM)).toFixed(1);
}

export function getBMICategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi >= 18.5 && bmi <= 24.9) return 'Normal';
  if (bmi >= 25 && bmi <= 29.9) return 'Overweight';
  return 'Obese';
}

export function calculateCalorieTarget(profile) {
  if (!profile) return 2000;
  let calories = 2000;
  if (profile.gender === 'female') calories = 1800;
  if (profile.gender === 'male') calories = 2200;

  if (profile.activityLevel === 'sedentary') calories -= 200;
  if (profile.activityLevel === 'moderate') calories += 150;
  if (profile.activityLevel === 'active') calories += 300;

  if (profile.goal === 'weight loss') calories -= 400;
  if (profile.goal === 'muscle gain') calories += 300;
  if (profile.goal === 'diabetes friendly') calories -= 100;
  if (profile.goal === 'heart healthy') calories -= 100;

  return Math.max(1200, calories);
}
