import React from 'react';
import { calculateBMI, getBMICategory, calculateCalorieTarget } from '../utils/healthLogic';
import { getMeals } from '../utils/storage';

function Dashboard({ profile, goToProfile, goToAnalyzer }) {
  if (!profile) {
    return (
      <div className="empty-state card fade-in">
        <h2>Welcome to NutriGuide AI</h2>
        <p>Please create your health profile to get started.</p>
        <button className="btn primary block mt-4" onClick={goToProfile}>Create Profile</button>
      </div>
    );
  }

  const bmi = calculateBMI(profile.weightKg, profile.heightCm);
  const bmiCategory = getBMICategory(bmi);
  const targetCalories = calculateCalorieTarget(profile);
  const meals = getMeals();
  const mealsToday = meals.filter(m => new Date(m.timestamp).toDateString() === new Date().toDateString());
  const avgScore = mealsToday.length ? Math.round(mealsToday.reduce((sum, m) => sum + m.healthScore, 0) / mealsToday.length) : 0;
  
  const totalMealsLogged = meals.length;
  const level = Math.floor(totalMealsLogged / 5) + 1;
  const xp = (totalMealsLogged % 5) * 20;

  return (
    <div className="dashboard fade-in">
      <h2>Hello, {profile.name}!</h2>

      <div className="card glass-card fade-in mb-4" style={{display: 'flex', alignItems: 'center', gap: '20px', background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(59,130,246,0.1))'}}>
        <div style={{fontSize: '3rem'}}>🏆</div>
        <div style={{flex: 1}}>
          <h3 style={{color: 'var(--primary-dark)', marginBottom: '5px'}}>Health Streak Level {level}</h3>
          <div style={{background: 'rgba(0,0,0,0.1)', height: '10px', borderRadius: '10px', overflow: 'hidden'}}>
            <div style={{background: 'var(--primary)', height: '100%', width: `${xp}%`, transition: 'width 0.5s ease'}}></div>
          </div>
          <small style={{display: 'block', marginTop: '5px', color: 'var(--text-muted)'}}>{xp}/100 XP to next level</small>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card glass-card">
          <h3>Goal</h3>
          <p className="highlight">{profile.goal}</p>
        </div>
        <div className="stat-card glass-card">
          <h3>BMI</h3>
          <p className="highlight">{bmi}</p>
          <span className="badge">{bmiCategory}</span>
        </div>
        <div className="stat-card glass-card">
          <h3>Daily Target</h3>
          <p className="highlight">{targetCalories} kcal</p>
        </div>
        <div className="stat-card glass-card">
          <h3>Today's Meals</h3>
          <p className="highlight">{mealsToday.length}</p>
        </div>
        <div className="stat-card glass-card">
          <h3>Avg Health Score</h3>
          <p className="highlight">{avgScore}/100</p>
        </div>
      </div>
      
      <div className="quick-actions card mt-4">
        <h3>Quick Action</h3>
        <p>Have you had your meal? Let AI analyze it for you.</p>
        <button className="btn primary block mt-4" onClick={goToAnalyzer}>Analyze a Meal</button>
      </div>
    </div>
  );
}

export default Dashboard;
