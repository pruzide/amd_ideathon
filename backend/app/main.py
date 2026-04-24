import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pathlib import Path
from dotenv import load_dotenv

from .models import AnalyzeMealRequest, GeneratePlanRequest, GenerateRecipeRequest, HealthResponse, AnalyzeMealResponse, MealPlanResponse, GenerateRecipeResponse
from .services.fallback_analyzer import fallback_analyze_meal, fallback_generate_recipe
from .services.gemini_service import gemini_analyze_meal, gemini_generate_plan, gemini_generate_recipe
from .services.meal_planner import fallback_generate_plan

load_dotenv()

app = FastAPI(title="NutriGuide AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health", response_model=HealthResponse)
def health_check():
    return {
        "status": "ok",
        "service": "NutriGuide AI API",
        "backend": "FastAPI"
    }

@app.post("/api/analyze-meal", response_model=AnalyzeMealResponse)
def analyze_meal(request: AnalyzeMealRequest):
    try:
        result = gemini_analyze_meal(request.mealText, request.profile.dict())
        if result:
            return result
        return fallback_analyze_meal(request.mealText, request.profile.dict())
    except Exception as e:
        print(f"Error in analyze_meal: {e}")
        return fallback_analyze_meal(request.mealText, request.profile.dict())

@app.post("/api/generate-plan", response_model=MealPlanResponse)
def generate_plan(request: GeneratePlanRequest):
    try:
        result = gemini_generate_plan(request.profile.dict())
        if result:
            return result
        return fallback_generate_plan(request.profile.dict())
    except Exception as e:
        print(f"Error in generate_plan: {e}")
        return fallback_generate_plan(request.profile.dict())

@app.post("/api/generate-recipe", response_model=GenerateRecipeResponse)
def generate_recipe(request: GenerateRecipeRequest):
    try:
        result = gemini_generate_recipe(request.ingredients, request.profile.dict())
        if result:
            return result
        return fallback_generate_recipe(request.ingredients, request.profile.dict())
    except Exception as e:
        print(f"Error in generate_recipe: {e}")
        return fallback_generate_recipe(request.ingredients, request.profile.dict())

FRONTEND_DIST = Path(__file__).resolve().parents[2] / "frontend" / "dist"

if FRONTEND_DIST.exists():
    app.mount("/", StaticFiles(directory=str(FRONTEND_DIST), html=True), name="static")

    @app.exception_handler(404)
    async def custom_404_handler(request, exc):
        return FileResponse(str(FRONTEND_DIST / "index.html"))

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8080))
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=port)
