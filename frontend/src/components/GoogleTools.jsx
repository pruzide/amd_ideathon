import React from 'react';
import { getHealthyRestaurantsUrl, getVegetarianRestaurantsUrl, getHealthyRecipesUrl, getCalendarReminderUrl } from '../utils/googleLinks';

function GoogleTools({ profile }) {
  const isVeg = profile.dietPreference === 'vegetarian' || profile.dietPreference === 'vegan';
  const mapsUrl = isVeg ? getVegetarianRestaurantsUrl() : getHealthyRestaurantsUrl();
  const recipesUrl = getHealthyRecipesUrl(profile.dietPreference, profile.goal);

  return (
    <div className="google-tools fade-in">
      <h2>Google Tools Integration</h2>
      
      <div className="tools-grid">
        <div className="tool-card card">
          <h3>🗺️ Google Maps</h3>
          <p>Find healthy restaurants near you based on your diet preference.</p>
          <a href={mapsUrl} target="_blank" rel="noreferrer" className="btn primary block mt-2">Find Restaurants</a>
        </div>
        
        <div className="tool-card card">
          <h3>🔍 Google Search</h3>
          <p>Discover new healthy recipes that fit your goal.</p>
          <a href={recipesUrl} target="_blank" rel="noreferrer" className="btn primary block mt-2">Search Recipes</a>
        </div>

        <div className="tool-card card">
          <h3>📅 Google Calendar</h3>
          <p>Set up healthy habits reminders.</p>
          <div className="calendar-buttons mt-2">
            <a href={getCalendarReminderUrl('breakfast')} target="_blank" rel="noreferrer" className="btn outline block mb-2">Add Breakfast Reminder</a>
            <a href={getCalendarReminderUrl('lunch')} target="_blank" rel="noreferrer" className="btn outline block mb-2">Add Lunch Reminder</a>
            <a href={getCalendarReminderUrl('water')} target="_blank" rel="noreferrer" className="btn outline block">Add Hydration Reminder</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GoogleTools;
