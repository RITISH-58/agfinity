from sqlalchemy.orm import Session
from typing import List, Dict, Any
from app.models.scheme_model import Scheme, FarmerInput, RecommendationResult
from app.schemas.crop_schema import CropRecommendationRequest, AgroEntrepreneurRequest
from app.ml.crop_recommender import CropRecommender
from app.models.crop_plan import CropPlan
from app.schemas.crop_plan import CropPlanCreate
from app.ml.weather_service import get_current_weather, generate_weather_alerts, get_weather_forecast
from app.ml.pest_prediction import predict_pest_risk
from app.ml.yield_prediction import predict_yield
from app.ml.fertilizer_recommendation import get_fertilizer_recommendation
from app.ml.crop_recommendation import get_companion_crops
from fastapi import HTTPException

class CropService:
    def __init__(self, db: Session):
        self.db = db
        self.recommender = CropRecommender()

    def get_crop_recommendations(self, request: CropRecommendationRequest) -> Dict[str, Any]:
        """Process farmer input and return crops."""
        
        # We can store the farmer input here as well, or just return the crops
        farmer_input = FarmerInput(
            soil_type=request.soil_type,
            nitrogen=request.nitrogen,
            phosphorus=request.phosphorus,
            potassium=request.potassium,
            ph_level=request.ph_level,
            water_availability=request.water_availability,
            location_state=request.state
        )
        self.db.add(farmer_input)
        self.db.commit()
        self.db.refresh(farmer_input)

        recommended_crops = self.recommender.recommend_crops(
            soil_type=request.soil_type,
            n=request.nitrogen,
            p=request.phosphorus,
            k=request.potassium,
            ph=request.ph_level,
            water=request.water_availability,
            state=request.state
        )

        # Basic history storage
        result = RecommendationResult(
            farmer_input_id=farmer_input.id,
            recommended_schemes=[],
            recommended_crops=[c["crop_name"] for c in recommended_crops],
            entrepreneur_opportunities=[]
        )
        self.db.add(result)
        self.db.commit()

        return {"recommended_crops": recommended_crops}

    def get_entrepreneur_opportunities(self, request: AgroEntrepreneurRequest) -> Dict[str, Any]:
        """Suggest business opportunities based on crops."""
        opportunities = self.recommender.get_entrepreneur_opportunities(request.recommended_crops)
        return {"entrepreneur_opportunities": opportunities}

    def create_crop_plan(self, plan_data: CropPlanCreate, user_id: int):
        new_plan = CropPlan(**plan_data.model_dump(), user_id=user_id)
        self.db.add(new_plan)
        self.db.commit()
        self.db.refresh(new_plan)
        return new_plan

    def get_crop_dashboard(self, plan_id: int, user_id: int):
        plan = self.db.query(CropPlan).filter(CropPlan.plan_id == plan_id, CropPlan.user_id == user_id).first()
        if not plan:
            raise HTTPException(status_code=404, detail="Crop plan not found or not authorized")
            
        weather = get_current_weather(plan.location)
        forecast = get_weather_forecast(plan.location, 7)
        alerts = generate_weather_alerts(forecast)
        
        pest_risk = predict_pest_risk(
            crop=plan.crop_type, 
            temperature=weather["temperature"], 
            humidity=weather["humidity"], 
            rainfall_mm=weather.get("rain_probability", 0) > 50 and 20.0 or 0.0
        )
        
        yield_data = predict_yield(
            crop_type=plan.crop_type,
            soil_type=plan.soil_type,
            rainfall_mm=100.0,
            temperature_c=weather["temperature"],
            land_size_acres=plan.land_acres
        )
        
        fertilizer = get_fertilizer_recommendation(
            crop_type=plan.crop_type,
            soil_type=plan.soil_type,
            season=plan.season
        )
        
        risk_reduction = get_companion_crops(main_crop=plan.crop_type)
        
        return {
            "plan_details": {
                "plan_id": plan.plan_id,
                "crop_type": plan.crop_type,
                "soil_type": plan.soil_type,
                "season": plan.season,
                "land_acres": plan.land_acres,
                "water_source": plan.water_source,
                "location": plan.location,
                "sowing_date": plan.sowing_date,
            },
            "weather": weather,
            "weather_alerts": alerts,
            "pest_risk": pest_risk,
            "yield_prediction": yield_data,
            "fertilizer_recommendation": fertilizer,
            "risk_reduction": risk_reduction,
            "market_trend": {
                "current_price_qt": 6500 if plan.crop_type.lower() == 'cotton' else 2200,
                "trend": "upward",
                "percentage_change": 4.5
            }
        }
