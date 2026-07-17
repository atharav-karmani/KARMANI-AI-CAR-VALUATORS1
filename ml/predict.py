# ml/predict.py
import os
import joblib
import sqlite3
import numpy as np
from ml.preprocess import preprocess_features
from ml.feature_engineering import apply_feature_engineering
from ml.utils import (
    DB_PATH,
    get_base_showroom_price,
    rule_based_fallback_valuation
)

ML_DIR = os.path.dirname(os.path.abspath(__file__))
SAVED_MODEL_DIR = os.path.join(ML_DIR, 'saved_model')
MODEL_PATH = os.path.join(SAVED_MODEL_DIR, 'model.pkl')
ENCODER_PATH = os.path.join(SAVED_MODEL_DIR, 'label_encoders.pkl')

# Global references cached in memory
_model = None
_encoders = None

def get_ml_resources():
    """
    Lazily loads model and label encoders once, caching them in memory.
    """
    global _model, _encoders
    if _model is None or _encoders is None:
        if os.path.exists(MODEL_PATH) and os.path.exists(ENCODER_PATH):
            _model = joblib.load(MODEL_PATH)
            _encoders = joblib.load(ENCODER_PATH)
        else:
            raise FileNotFoundError("Model file or encoders file not found in saved_model/ folder.")
    return _model, _encoders

def predict_valuation(data):
    """
    ML prediction engine entry point.
    Runs prediction and returns parameters, falling back to rule-based calculations on failure.
    """
    try:
        # Load resources
        model, encoders = get_ml_resources()
        
        brand = data.get('brand', '').strip()
        model_name = data.get('model', '').strip()
        variant = data.get('variant', '').strip()
        manufacturing_year = int(data.get('manufacturing_year', 2022))
        kilometers_driven = int(data.get('kilometers_driven', 30000))
        owner_number = int(data.get('owner_number', 1))
        
        # Inspection parameters
        engine_cond = data.get('engine_condition', 'Good')
        gearbox_cond = data.get('gearbox_condition', 'Good')
        brake_cond = data.get('brake_condition', 'Good')
        tyre_cond = data.get('tyre_condition', 'Good')
        accident_history = data.get('accident_history', 'No')
        rc_available = data.get('rc_available', 'Yes')
        
        # 1. Fetch base price
        base_price = get_base_showroom_price(brand, model_name, variant)
        
        # 2. Preprocess & Predict
        X = preprocess_features(data, encoders, feature_engine=apply_feature_engineering)
        predicted_val = float(model.predict(X)[0])
        
        # Bound predictions for extreme cases
        predicted_val = max(base_price * 0.05, min(base_price * 0.95, predicted_val))
        final_rs = round(predicted_val)
        
        # 3. Derive pricing ranges
        low_range = round(final_rs * 0.93)
        high_range = round(final_rs * 1.07)
        expected_selling = round(final_rs * 1.02)
        depreciation_percentage = max(5.0, min(95.0, (1.0 - (final_rs / base_price)) * 100.0))
        
        # 4. Health & AI Score derivations
        health_score = 99
        if engine_cond == "Needs Repair": health_score -= 15
        if gearbox_cond == "Needs Repair": health_score -= 10
        if brake_cond == "Needs Repair": health_score -= 8
        if tyre_cond == "Needs Repair": health_score -= 10
        if accident_history != 'No': health_score -= 25
        health_score = int(max(20, health_score))
        
        ai_score = int(max(20, min(99, health_score)))
        age = 2026 - manufacturing_year
        confidence = int(max(40, min(98, 98 - (age * 1.5) - (owner_number * 3.5) - (kilometers_driven * 0.000005))))
        
        # Deal rating
        if ai_score >= 82:
            deal_rating = "Excellent Deal"
        elif ai_score >= 70:
            deal_rating = "Very Good Deal"
        elif ai_score >= 58:
            deal_rating = "Good Deal"
        elif ai_score >= 45:
            deal_rating = "Average Deal"
        else:
            deal_rating = "Poor Deal"
            
        popular_brands = ['Maruti Suzuki', 'Hyundai', 'Tata Motors', 'Mahindra', 'Toyota']
        demand_score = 80 if brand in popular_brands else 55
        demand_score -= age * 2
        demand_score = int(max(15, min(98, demand_score)))
        
        if demand_score >= 75:
            selling_time_label = "Fast Sale"
            selling_time_days = "7-10 Days"
        elif demand_score >= 50:
            selling_time_label = "Average Sale"
            selling_time_days = "15-25 Days"
        else:
            selling_time_label = "Slow Sale"
            selling_time_days = "More than 30 Days"
            
        # Future predictions
        future_1 = round(final_rs * 0.88)
        future_2 = round(final_rs * 0.77)
        future_3 = round(final_rs * 0.68)
        
        # Historical trend lines
        trend_prices = []
        for yr in range(2022, 2027):
            age_at_yr = yr - manufacturing_year
            if age_at_yr < 0:
                val_at_yr = base_price
            else:
                val_at_yr = final_rs * (1.10 ** age_at_yr)
                val_at_yr = min(base_price, val_at_yr)
            trend_prices.append(round(val_at_yr))
            
        recom = f"This {brand} {model_name} {variant} has been evaluated by our Random Forest ML engine with a health score of {ai_score}/100. It is rated as an '{deal_rating}' in the pre-owned market. "
        if rc_available == 'No':
            recom += "Missing Registration Certificate (RC) severely limits transferability. "
        if engine_cond == 'Needs Repair':
            recom += "Mechanical engine repair requires attention."
            
        return {
            'estimated_market_value': final_rs,
            'expected_selling_price': expected_selling,
            'fair_price_low': low_range,
            'fair_price_high': high_range,
            'depreciation_percentage': round(depreciation_percentage, 1),
            'ai_valuation_score': ai_score,
            'confidence_score': confidence,
            'vehicle_health_score': health_score,
            'deal_rating': deal_rating,
            'demand_score': demand_score,
            'selling_time_label': selling_time_label,
            'selling_time_days': selling_time_days,
            'future_1': future_1,
            'future_2': future_2,
            'future_3': future_3,
            'trend_prices': trend_prices,
            'recom_reason': recom,
            'buyer_recom': "Acquisition is recommended only if price falls within the lower fair range.",
            'seller_recom': "Liquidation is recommended within 30 days to avoid further market depreciation.",
            'maintenance_tips': "Change fluids, inspect brake linings, and replace minor consumables.",
            'repair_tips': f"Address any {engine_cond if engine_cond != 'Good' else 'general'} defects immediately.",
            'negotiation_tips': "Highlight verified inspection logs to lock premium resale pricing."
        }
    except Exception as e:
        print("ML Prediction failed/missing. Running rule-based fallback calculation. Error:", e)
        return rule_based_fallback_valuation(data)
