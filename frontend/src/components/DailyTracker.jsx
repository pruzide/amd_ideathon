import React, { useState, useEffect } from 'react';
import { getMeals, deleteMeal, clearMeals } from '../utils/storage';

function DailyTracker() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    setMeals(getMeals());
  }, []);

  const handleDelete = (id) => {
    deleteMeal(id);
    setMeals(getMeals());
  };

  const handleClear = () => {
    if (confirm('Clear all meals?')) {
      clearMeals();
      setMeals([]);
    }
  };

  const totalCalories = meals.reduce((sum, m) => sum + m.estimatedCalories, 0);
  const avgScore = meals.length ? Math.round(meals.reduce((sum, m) => sum + m.healthScore, 0) / meals.length) : 0;
  const bestMeal = meals.length ? [...meals].sort((a,b) => b.healthScore - a.healthScore)[0] : null;

  return (
    <div className="daily-tracker fade-in">
      <h2>Daily Tracker</h2>
      
      <div className="summary-cards mb-4">
        <div className="stat-card glass-card mb-2">
          <h3>Calories</h3>
          <p className="highlight">{totalCalories}</p>
        </div>
        <div className="stat-card glass-card">
          <h3>Avg Score</h3>
          <p className="highlight">{avgScore}</p>
        </div>
      </div>

      <div className="meals-list">
        {meals.length === 0 ? (
          <p className="empty-msg">No meals logged today.</p>
        ) : (
          meals.map(m => (
            <div key={m.id} className="tracked-meal card mb-2">
              <div className="meal-header">
                <h4>{m.mealText}</h4>
                <button className="btn icon-btn" onClick={() => handleDelete(m.id)}>❌</button>
              </div>
              <div className="meal-details">
                <span className="badge">Score: {m.healthScore}</span>
                <span className="badge">Cals: {m.estimatedCalories}</span>
                <small>{new Date(m.timestamp).toLocaleTimeString()}</small>
              </div>
            </div>
          ))
        )}
      </div>

      {bestMeal && (
        <div className="alert success mt-4">
          <strong>Best Meal:</strong> {bestMeal.mealText} ({bestMeal.healthScore}/100)
        </div>
      )}

      {meals.length > 0 && (
        <button className="btn danger block mt-4" onClick={handleClear}>Clear All Meals</button>
      )}
    </div>
  );
}

export default DailyTracker;
