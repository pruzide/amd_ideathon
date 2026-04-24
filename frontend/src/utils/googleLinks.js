export function getHealthyRestaurantsUrl() {
  return "https://www.google.com/maps/search/healthy+restaurants+near+me";
}

export function getVegetarianRestaurantsUrl() {
  return "https://www.google.com/maps/search/healthy+vegetarian+restaurants+near+me";
}

export function getHealthyRecipesUrl(diet, goal) {
  const query = encodeURIComponent(`healthy ${diet || ''} ${goal || ''} recipes`);
  return `https://www.google.com/search?q=${query}`;
}

export function getCalendarReminderUrl(mealType) {
  const dateStr = new Date(Date.now() + 86400000).toISOString().split('T')[0].replace(/-/g, '');
  let timeStr1 = '080000';
  let timeStr2 = '090000';
  if (mealType === 'lunch') {
    timeStr1 = '130000';
    timeStr2 = '140000';
  } else if (mealType === 'water') {
    timeStr1 = '100000';
    timeStr2 = '101500';
  }
  
  const title = encodeURIComponent(`Healthy ${mealType} Reminder`);
  const details = encodeURIComponent(`Time to focus on your health and have a balanced ${mealType}.`);
  const dates = `${dateStr}T${timeStr1}/${dateStr}T${timeStr2}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&dates=${dates}`;
}
