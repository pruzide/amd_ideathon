# NutriGuide AI

## Challenge Vertical
Food & Health App

## Problem Statement
Design a smart solution that helps individuals make better food choices and build healthier eating habits by leveraging available data, user behavior, and contextual inputs.

## Solution Overview
NutriGuide AI is a smart food and health assistant designed for busy students and working professionals who want healthier eating habits but do not know what to eat. The application offers personalized health profiles, AI-driven meal analysis, dynamic smart meal plans, daily tracking, and Google Services integration to make healthy eating actionable and convenient.

## Key Features
- **Personalized Health Profiles**: Captures demographics, goals, diets, allergies, and medical contexts to drive smart decisions.
- **AI Meal Analyzer**: Analyzes plain-text meals, providing a health score out of 100, calorie and macro estimates, pros/concerns, warnings (e.g. for allergens or medical conflicts), and better swaps.
- **Smart Meal Planner**: Generates full-day contextual meal plans that adjust based on budget, goals, and diet.
- **Daily Tracker**: Stores user meals locally to summarize daily health scores and calorie intake.
- **Dynamic Decision Logic**: Tailors recommendations specifically to context, like warning a diabetic user about sugar or suggesting cheap protein sources for low-budget users.

## Google Services Used
1. **Gemini API**: Used for AI-powered meal analysis and meal plan generation when GEMINI_API_KEY is available. (Includes a robust fallback logic if the API key is missing).
2. **Google Maps**: Used to help users find nearby healthy restaurants based on their dietary preferences.
3. **Google Calendar**: Used to create actionable meal and hydration reminders directly into the user's calendar.
4. **Google Search**: Used to help users discover healthy recipes customized to their diet preference and goal.

## User Flow
1. User opens the app and creates a health profile (goal, diet, allergies, medical context).
2. The Dashboard displays dynamic metrics like BMI, target calories, and daily stats.
3. User enters a meal in the Meal Analyzer (e.g. "2 samosas and chai with sugar").
4. The app scores the meal, highlights risks (like sugar for diabetics), and offers better swaps.
5. User views the Smart Meal Plan to see a complete daily structure tailored to their profile.
6. User can save meals to the Daily Tracker to monitor progress.
7. User explores Google Tools to find nearby healthy restaurants or set calendar reminders.

## Architecture
- **Backend**: Python FastAPI providing secure REST APIs for meal analysis and planning. Mounts the React frontend statically for a streamlined single-container deployment.
- **Frontend**: React + Vite single-page application focused on speed, stability, and zero complex dependencies. Uses plain CSS for responsive styling.
- **Data Persistence**: Uses `localStorage` to securely store profile and daily tracking data on the client side without needing a database.

## Tech Stack
- Frontend: React, Vite, Plain CSS
- Backend: Python, FastAPI, Uvicorn, Pydantic, google-generativeai
- Deployment: Docker, Google Cloud Run

## Project Structure
```text
nutriguide-ai/
  README.md
  LICENSE
  .gitignore
  .env.example
  package.json
  Dockerfile
  backend/
    requirements.txt
    app/
      main.py
      models.py
      services/
      utils/
  frontend/
    package.json
    index.html
    src/
```

## Local Setup Instructions

### Backend:
```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Mac/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8080
```

### Frontend:
```bash
cd frontend
npm install
npm run dev
# Open: http://localhost:5173
```

### Root Convenience Commands:
```bash
npm run frontend:install
npm run backend:install
npm run backend:dev
npm run frontend:dev
```

## Environment Variables
Check `.env.example` at the root:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=8080
VITE_API_BASE_URL=http://localhost:8080
```

## How the Solution Works
The frontend captures context and sends it to the FastAPI backend. If `GEMINI_API_KEY` is provided, it leverages Google Gemini 1.5 Flash to synthesize intelligent nutritional data. If not, it uses a comprehensive local rule-based system (`fallback_analyzer.py`) to grade the meal, assign penalties for allergens or medical risks, and suggest swaps.

## Decision Logic
- **Diabetic**: Penalizes refined carbs/sugar heavily.
- **Hypertension**: Penalizes salty/processed foods.
- **Weight Loss/Muscle Gain**: Adjusts calorie targets and highlights protein necessity.
- **Budget**: Switches meal plan to affordable staples (e.g. Dal, Poha) if low.
- **Allergies**: Completely flags/excludes ingredients if an allergen is present.

## API Endpoints
- `GET /api/health` - System health check.
- `POST /api/analyze-meal` - Submits meal string and profile for scoring and insights.
- `POST /api/generate-plan` - Requests a custom meal plan based on profile context.

## Security Considerations
- Backend loads API keys securely via environment variables.
- Frontend never exposes the Gemini key.
- Pydantic models validate all incoming requests to the API.

## Accessibility Considerations
- High contrast plain CSS design for easy reading.
- Semantic HTML (labels, headers, accessible inputs).
- Error messages are clear and color-coded.

## Testing Approach
- Built-in local fallback ensures the application runs perfectly without external API dependencies.
- Pytest suite (`tests/test_health_logic.py`) covers BMI logic, allergy detection, score clamping, and dietary boundaries.

## Assumptions Made
- A fully functional MVP must prioritize stability and immediate value, hence avoiding complex OAuth or databases in a 1-hour hackathon.
- Default macros and fallback calories use generalized heuristic values to maintain demo viability.

## Demo Script
1. Open NutriGuide AI.
2. Create profile: Name: Sourabh, Age: 25, Gender: Male, Height: 175 cm, Weight: 82 kg, Goal: Weight loss, Diet: Vegetarian, Allergy: None, Budget: Low, Activity: Moderate, Medical context: Diabetes.
3. Go to Meal Analyzer.
4. Enter: "2 samosas and chai with sugar".
5. Show: Lower health score, Sugar warning for diabetic user, Fried food concern, Healthier swaps.
6. Save meal to tracker.
7. Go to Daily Tracker and show summary.
8. Generate meal plan.
9. Open Google Maps healthy restaurant link.
10. Add Google Calendar breakfast reminder.

## Future Improvements
- Persistent PostgreSQL/Firestore database for multi-device sync.
- Google OAuth for seamless user authentication.
- Detailed macro tracking charts using libraries.
- Barcode scanning for instant ingredient analysis.

