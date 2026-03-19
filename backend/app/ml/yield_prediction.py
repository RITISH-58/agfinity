# app/ml/yield_prediction.py
import random

def predict_yield(crop_type: str, soil_type: str, rainfall_mm: float, temperature_c: float, land_size_acres: float):
    """
    Mocked yield prediction regression model. 
    In production, this would load an XGBoost or Random Forest model.
    """
    # Base yield per acre in quintals
    base_yields = {
        "Rice": 22.0,
        "Wheat": 18.0,
        "Maize": 25.0,
        "Cotton": 12.0,
        "Sugarcane": 300.0,
        "Soybean": 15.0,
        "Tomato": 120.0
    }
    
    base = base_yields.get(crop_type.capitalize(), 20.0)
    
    # Soil multiplier
    soil_mult = 1.0
    if soil_type.lower() in ['loamy', 'alluvial']:
        soil_mult = 1.15
    elif soil_type.lower() in ['sandy', 'arid']:
        soil_mult = 0.85
        
    # Weather penalty/bonus
    weather_mult = 1.0
    if temp_out_of_bounds(crop_type, temperature_c):
        weather_mult -= 0.15
    if rain_out_of_bounds(crop_type, rainfall_mm):
        weather_mult -= 0.20
        
    # Random variance (+/- 5%) to simulate real-world noise
    variance = random.uniform(0.95, 1.05)
    
    yield_per_acre = base * soil_mult * weather_mult * variance
    total_yield = yield_per_acre * land_size_acres
    
    return {
        "expected_yield_per_acre": round(yield_per_acre, 2),
        "total_expected_yield": round(total_yield, 2),
        "unit": "quintals"
    }

def temp_out_of_bounds(crop: str, temp: float):
    if crop.lower() == 'wheat' and temp > 30: return True
    if crop.lower() == 'rice' and temp < 20: return True
    return False

def rain_out_of_bounds(crop: str, rain: float):
    if crop.lower() == 'rice' and rain < 50: return True
    if crop.lower() in ['wheat', 'cotton'] and rain > 150: return True
    return False
