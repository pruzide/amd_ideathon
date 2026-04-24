import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import ProfileForm from './components/ProfileForm';
import MealAnalyzer from './components/MealAnalyzer';
import MealPlanner from './components/MealPlanner';
import DailyTracker from './components/DailyTracker';
import GoogleTools from './components/GoogleTools';
import Disclaimer from './components/Disclaimer';
import SmartRecipe from './components/SmartRecipe';
import { getProfile } from './utils/storage';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profile, setProfile] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    setProfile(getProfile());
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleProfileSave = () => {
    setProfile(getProfile());
    setActiveTab('dashboard');
  };

  return (
    <div className="app-container">
      <button className="theme-toggle no-print" onClick={toggleTheme} title="Toggle Dark Mode">
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      <header className="app-header">
        <h1>NutriGuide AI</h1>
        <p className="subtitle">Smart Food & Health Assistant</p>
      </header>

      <nav className="app-nav">
        <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>Dashboard</button>
        <button className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}>Profile</button>
        {profile && (
          <>
            <button className={activeTab === 'analyzer' ? 'active' : ''} onClick={() => setActiveTab('analyzer')}>Analyzer</button>
            <button className={activeTab === 'planner' ? 'active' : ''} onClick={() => setActiveTab('planner')}>Meal Plan</button>
            <button className={activeTab === 'recipe' ? 'active' : ''} onClick={() => setActiveTab('recipe')}>AI Recipe</button>
            <button className={activeTab === 'tracker' ? 'active' : ''} onClick={() => setActiveTab('tracker')}>Tracker</button>
            <button className={activeTab === 'google' ? 'active' : ''} onClick={() => setActiveTab('google')}>Google Tools</button>
          </>
        )}
      </nav>

      <main className="app-main">
        {activeTab === 'dashboard' && <Dashboard profile={profile} goToProfile={() => setActiveTab('profile')} goToAnalyzer={() => setActiveTab('analyzer')} />}
        {activeTab === 'profile' && <ProfileForm existingProfile={profile} onSave={handleProfileSave} />}
        {activeTab === 'analyzer' && profile && <MealAnalyzer profile={profile} />}
        {activeTab === 'planner' && profile && <MealPlanner profile={profile} />}
        {activeTab === 'recipe' && profile && <SmartRecipe profile={profile} />}
        {activeTab === 'tracker' && profile && <DailyTracker />}
        {activeTab === 'google' && profile && <GoogleTools profile={profile} />}
      </main>

      <Disclaimer />
    </div>
  );
}

export default App;
