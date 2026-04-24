import React, { useState } from 'react';
import { analyzeMeal } from '../utils/api';
import { saveMeal } from '../utils/storage';

function MealAnalyzer({ profile }) {
  const [mealText, setMealText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Voice Dictation.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMealText((prev) => prev ? prev + ' ' + transcript : transcript);
    };
    recognition.start();
  };

  const handleAnalyze = async () => {
    if (!mealText) return;
    setLoading(true);
    setResult(null);
    setSaved(false);
    try {
      const data = await analyzeMeal(mealText, profile);
      setResult(data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const handleSave = () => {
    if (result) {
      saveMeal({ mealText, ...result });
      setSaved(true);
    }
  };

  return (
    <div className="meal-analyzer fade-in">
      <h2>Analyze Your Meal</h2>
      <div className="card">
        <textarea 
          placeholder="What did you eat? E.g., 2 samosas and chai with sugar" 
          value={mealText} 
          onChange={(e) => setMealText(e.target.value)} 
          className="meal-input"
        />
        <div style={{ display: 'flex', gap: '10px' }}>
            <button className={`btn outline block mt-4 ${isListening ? 'danger' : ''}`} onClick={startListening} disabled={loading}>
              {isListening ? '🎙️ Listening...' : '🎙️ Dictate'}
            </button>
            <button className="btn primary block mt-4" onClick={handleAnalyze} disabled={loading || !mealText}>
              {loading ? 'Analyzing...' : 'Analyze Meal'}
            </button>
        </div>
      </div>

      {result && (
        <div className="result-panel card fade-in mt-4">
          <div className="score-section">
            <div className="score-circle">
              <span className="score-value">{result.healthScore}</span>
              <span className="score-max">/100</span>
            </div>
            <div className="calories">
              <strong>{result.estimatedCalories}</strong> kcal
            </div>
          </div>
          
          <div className="macros-grid">
            <div className="macro-card">Protein<br/><b>{result.macros.protein}</b></div>
            <div className="macro-card">Carbs<br/><b>{result.macros.carbs}</b></div>
            <div className="macro-card">Fat<br/><b>{result.macros.fat}</b></div>
          </div>

          {result.warnings && result.warnings.length > 0 && (
            <div className="alert warning">
              <h4>⚠️ Warnings</h4>
              <ul>{result.warnings.map((w, i) => <li key={i}>{w}</li>)}</ul>
            </div>
          )}

          <div className="feedback-section mt-4">
            <div className="pros">
              <h4>✅ Pros</h4>
              <ul>{result.pros.map((p, i) => <li key={i}>{p}</li>)}</ul>
            </div>
            <div className="concerns">
              <h4>❌ Concerns</h4>
              <ul>{result.concerns.map((c, i) => <li key={i}>{c}</li>)}</ul>
            </div>
          </div>

          <div className="swaps-section mt-4">
            <h4>🔄 Better Swaps</h4>
            <ul>{result.swaps.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>

          <div className="advice-section mt-4">
            <h4>💡 Advice</h4>
            <p>{result.personalizedAdvice}</p>
          </div>

          <div className="source-info mt-4">
            <small>Analyzed by: {result.source}</small>
          </div>

          <button className={`btn ${saved ? 'secondary' : 'primary'} block mt-4`} onClick={handleSave} disabled={saved}>
            {saved ? 'Saved to Tracker!' : 'Save Meal'}
          </button>
        </div>
      )}
    </div>
  );
}

export default MealAnalyzer;
