import React, { useState } from 'react';
import { saveProfile } from '../utils/storage';

function ProfileForm({ existingProfile, onSave }) {
  const [formData, setFormData] = useState(existingProfile || {
    name: '', age: '', gender: 'male', heightCm: '', weightKg: '',
    goal: 'balanced diet', dietPreference: 'vegetarian', allergies: [], budget: 'medium',
    activityLevel: 'moderate', medicalContext: 'none', mealTimingPreference: 'regular'
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      const newAllergies = checked 
        ? [...formData.allergies, value].filter(a => a !== 'none')
        : formData.allergies.filter(a => a !== value);
      
      if (value === 'none' && checked) {
        setFormData({ ...formData, allergies: ['none'] });
      } else {
        setFormData({ ...formData, allergies: newAllergies.length ? newAllergies : ['none'] });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.age || !formData.heightCm || !formData.weightKg) {
      setError('Please fill in all required fields.');
      return;
    }
    if (formData.age <= 0 || formData.heightCm <= 0 || formData.weightKg <= 0) {
      setError('Please enter realistic numerical values.');
      return;
    }
    setError('');
    saveProfile({ ...formData, age: Number(formData.age), heightCm: Number(formData.heightCm), weightKg: Number(formData.weightKg) });
    onSave();
  };

  return (
    <div className="profile-form card fade-in">
      <h2>Health Profile</h2>
      {error && <div className="alert error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Age *</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Gender *</label>
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Height (cm) *</label>
            <input type="number" name="heightCm" value={formData.heightCm} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Weight (kg) *</label>
            <input type="number" name="weightKg" value={formData.weightKg} onChange={handleChange} required />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Goal</label>
            <select name="goal" value={formData.goal} onChange={handleChange}>
              <option value="weight loss">Weight Loss</option>
              <option value="muscle gain">Muscle Gain</option>
              <option value="balanced diet">Balanced Diet</option>
              <option value="diabetes friendly">Diabetes Friendly</option>
              <option value="heart healthy">Heart Healthy</option>
            </select>
          </div>
          <div className="form-group">
            <label>Diet Preference</label>
            <select name="dietPreference" value={formData.dietPreference} onChange={handleChange}>
              <option value="vegetarian">Vegetarian</option>
              <option value="non-vegetarian">Non-Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="eggetarian">Eggetarian</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Allergies</label>
          <div className="checkbox-group">
            {['nuts', 'dairy', 'gluten', 'soy', 'shellfish', 'none'].map(item => (
              <label key={item} className="checkbox-label">
                <input type="checkbox" name="allergies" value={item} checked={formData.allergies.includes(item)} onChange={handleChange} />
                {item}
              </label>
            ))}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Budget</label>
            <select name="budget" value={formData.budget} onChange={handleChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="form-group">
            <label>Activity Level</label>
            <select name="activityLevel" value={formData.activityLevel} onChange={handleChange}>
              <option value="sedentary">Sedentary</option>
              <option value="light">Light</option>
              <option value="moderate">Moderate</option>
              <option value="active">Active</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Medical Context</label>
            <select name="medicalContext" value={formData.medicalContext} onChange={handleChange}>
              <option value="none">None</option>
              <option value="diabetes">Diabetes</option>
              <option value="hypertension">Hypertension</option>
              <option value="heart health">Heart Health</option>
              <option value="high cholesterol">High Cholesterol</option>
            </select>
          </div>
          <div className="form-group">
            <label>Meal Timing</label>
            <select name="mealTimingPreference" value={formData.mealTimingPreference} onChange={handleChange}>
              <option value="early">Early</option>
              <option value="regular">Regular</option>
              <option value="late">Late</option>
              <option value="irregular">Irregular</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn primary block mt-4">Save Profile</button>
      </form>
    </div>
  );
}

export default ProfileForm;
