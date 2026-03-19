import pandas as pd
import numpy as np
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error
import joblib
import os
import random
from datetime import datetime, timedelta

# Create directories if they don't exist
os.makedirs("app/ml/models", exist_ok=True)
os.makedirs("app/ml/data", exist_ok=True)

def generate_synthetic_data(n_samples=1000):
    np.random.seed(42)
    
    crops = ['Rice', 'Wheat', 'Maize', 'Cotton', 'Sugarcane', 'Groundnut']
    seasons = ['Kharif', 'Rabi', 'Zaid']
    soils = ['Alluvial', 'Black', 'Red', 'Laterite']
    states = ['Telangana', 'Andhra Pradesh', 'Maharashtra', 'Punjab', 'Uttar Pradesh']

    data = []
    
    for _ in range(n_samples):
        crop = np.random.choice(crops)
        season = np.random.choice(seasons)
        soil = np.random.choice(soils)
        state = np.random.choice(states)
        
        # Simulated factors based on crop type (simplified logic)
        rainfall_mm = np.random.uniform(200, 1500)
        temperature_c = np.random.uniform(15, 45)
        fertilizer_kgha = np.random.uniform(50, 200)
        
        # Base yield + random noise
        base_yield = 0
        if crop == 'Rice': base_yield = 4000
        elif crop == 'Wheat': base_yield = 3500
        elif crop == 'Maize': base_yield = 5000
        elif crop == 'Cotton': base_yield = 2000
        elif crop == 'Sugarcane': base_yield = 70000
        elif crop == 'Groundnut': base_yield = 1500
        
        yield_kg_per_ha = base_yield * (1 + np.random.uniform(-0.2, 0.2)) # +/- 20% variance
        
        # Cost of cultivation
        cost_seed = np.random.uniform(500, 2000)
        cost_fertilizer = fertilizer_kgha * 20
        cost_labor = np.random.uniform(5000, 15000)
        total_cost = cost_seed + cost_fertilizer + cost_labor
        
        # Market Price
        market_price_per_kg = 0
        if crop == 'Rice': market_price_per_kg = 20
        elif crop == 'Wheat': market_price_per_kg = 25
        elif crop == 'Maize': market_price_per_kg = 18
        elif crop == 'Cotton': market_price_per_kg = 60
        elif crop == 'Sugarcane': market_price_per_kg = 3
        elif crop == 'Groundnut': market_price_per_kg = 50
        
        market_price_per_kg = market_price_per_kg * (1 + np.random.uniform(-0.1, 0.15))
        
        revenue = yield_kg_per_ha * market_price_per_kg
        profit = revenue - total_cost
        
        data.append({
            'Crop': crop,
            'Season': season,
            'Soil': soil,
            'State': state,
            'Rainfall_mm': rainfall_mm,
            'Temperature_C': temperature_c,
            'Fertilizer_kg_ha': fertilizer_kgha,
            'Yield_kg_ha': yield_kg_per_ha,
            'Total_Cost': total_cost,
            'Market_Price_kg': market_price_per_kg,
            'Profit': profit
        })
        
    df = pd.DataFrame(data)
    df.to_csv("app/ml/data/crop_data.csv", index=False)
    return df

def train_profit_model(df):
    print("Training Profit Prediction Model...")
    
    # Preprocessing
    df = pd.get_dummies(df, columns=['Crop', 'Season', 'Soil', 'State'], drop_first=True)
    
    X = df.drop(['Profit', 'Yield_kg_ha', 'Total_Cost', 'Market_Price_kg'], axis=1) # Predicting profit based on input conditions
    y = df['Profit']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = xgb.XGBRegressor(objective='reg:squarederror', n_estimators=100, seed=42)
    model.fit(X_train, y_train)
    
    predictions = model.predict(X_test)
    rmse = np.sqrt(mean_squared_error(y_test, predictions))
    print(f"Profit Model RMSE: {rmse}")
    
    joblib.dump(model, "app/ml/models/profit_model.pkl")
    joblib.dump(list(X.columns), "app/ml/models/profit_model_features.pkl")
    print("Profit Model Saved.")

def generate_price_history_data():
    print("Generating Price History Data...")
    dates = pd.date_range(start="2023-01-01", end="2024-01-01", freq='W')
    crops = ['Rice', 'Wheat', 'Maize', 'Cotton']
    
    price_history = []
    
    for crop in crops:
        base_price = 20 if crop == 'Rice' else 25 if crop == 'Wheat' else 18
        if crop == 'Cotton': base_price = 60
        
        current_price = base_price
        for date in dates:
            change = np.random.uniform(-1, 1.5)
            current_price += change
            current_price = max(5, current_price)
            price_history.append({
                'Date': date,
                'Crop': crop,
                'Price': current_price
            })
            
    df_prices = pd.DataFrame(price_history)
    df_prices.to_csv("app/ml/data/price_history.csv", index=False)
    print("Price History Data Saved.")

if __name__ == "__main__":
    df = generate_synthetic_data()
    train_profit_model(df)
    generate_price_history_data()
