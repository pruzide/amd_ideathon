import React, { useState, useEffect } from 'react';
import { getMeals, clearMeals } from '../utils/storage';

function DailyTracker() {
  const [meals, setMeals] = useState([]);
  const [water, setWater] = useState(0);

  useEffect(() => {
    setMeals(getMeals());
    const savedWater = localStorage.getItem('waterCount');
    if (savedWater) setWater(parseInt(savedWater));
  }, []);

  const handleClear = () => {
    clearMeals();
    setMeals([]);
    setWater(0);
    localStorage.removeItem('waterCount');
  };

  const handleAddWater = () => {
    const newWater = water < 15 ? water + 1 : water;
    setWater(newWater);
    localStorage.setItem('waterCount', newWater.toString());
  };

  const handleRemoveWater = () => {
    const newWater = water > 0 ? water - 1 : 0;
    setWater(newWater);
    localStorage.setItem('waterCount', newWater.toString());
  };

  const totalCalories = meals.reduce((sum, m) => sum + m.estimatedCalories, 0);
  const avgScore = meals.length ? Math.round(meals.reduce((sum, m) => sum + m.healthScore, 0) / meals.length) : 0;

  return (
    <div className="daily-tracker fade-in">
      <h2>Daily Tracker 📈</h2>
      
      <div className="stats-grid mb-4">
        <div className="stat-card glass-card">
          <h3>Total Calories</h3>
          <p className="highlight">{totalCalories}</p>
        </div>
        <div className="stat-card glass-card">
          <h3>Meals Tracked</h3>
          <p className="highlight">{meals.length}</p>
        </div>
        <div className="stat-card glass-card">
          <h3>Avg Health Score</h3>
          <p className="highlight">{avgScore}</p>
        </div>
      </div>

      <div className="card glass-card water-tracker">
        <h3>💧 Hydration Tracker</h3>
        <p>Target: 8+ glasses a day</p>
        <div className="water-glasses">
          {[...Array(15)].map((_, i) => (
            <span key={i} className="glass" style={{opacity: i < water ? 1 : 0.3}} onClick={i === water ? handleAddWater : i === water - 1 ? handleRemoveWater : undefined}>
              🥛
            </span>
          ))}
        </div>
        <div className="mt-2">
          <button className="btn outline" onClick={handleAddWater} style={{marginRight: '10px'}}>+ Add Water</button>
          <button className="btn outline" onClick={handleRemoveWater} disabled={water === 0}>- Remove</button>
        </div>
      </div>

      {meals.length === 0 ? (
        <p>No meals tracked yet today.</p>
      ) : (
        <div className="card mt-4">
          <h3 className="mb-2">Logged Meals</h3>
          <div style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
            {meals.map((meal, index) => (
              <div key={index} className="tracked-meal" style={{borderLeftColor: meal.healthScore > 70 ? 'var(--success)' : meal.healthScore < 40 ? 'var(--danger)' : 'var(--warning)'}}>
                <div className="meal-header">
                  <h4>{meal.mealText}</h4>
                  <span className="badge" style={{borderColor: 'transparent', background: meal.healthScore > 70 ? 'var(--success)' : meal.healthScore < 40 ? 'var(--danger)' : 'var(--warning)', color: 'white'}}>
                    Score: {meal.healthScore}
                  </span>
                </div>
                <div className="meal-details">
                  <span>🔥 {meal.estimatedCalories} kcal</span>
                  <span>🥩 P: {meal.macros.protein}</span>
                  <span>🍞 C: {meal.macros.carbs}</span>
                  <span>🥑 F: {meal.macros.fat}</span>
                </div>
                <small className="mt-2 text-muted">{new Date(meal.timestamp).toLocaleTimeString()}</small>
              </div>
            ))}
          </div>
          <button className="btn danger block mt-4" onClick={handleClear}>Reset Tracker</button>
        </div>
      )}
    </div>
  );
}

export default DailyTracker;
