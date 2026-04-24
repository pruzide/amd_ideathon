export function getProfile() {
  const profile = localStorage.getItem('nutriguide_profile');
  return profile ? JSON.parse(profile) : null;
}

export function saveProfile(profile) {
  localStorage.setItem('nutriguide_profile', JSON.stringify(profile));
}

export function getMeals() {
  const meals = localStorage.getItem('nutriguide_meals');
  return meals ? JSON.parse(meals) : [];
}

export function saveMeal(meal) {
  const meals = getMeals();
  meals.push({ ...meal, id: Date.now().toString(), timestamp: new Date().toISOString() });
  localStorage.setItem('nutriguide_meals', JSON.stringify(meals));
}

export function deleteMeal(id) {
  let meals = getMeals();
  meals = meals.filter(m => m.id !== id);
  localStorage.setItem('nutriguide_meals', JSON.stringify(meals));
}

export function clearMeals() {
  localStorage.setItem('nutriguide_meals', JSON.stringify([]));
}
