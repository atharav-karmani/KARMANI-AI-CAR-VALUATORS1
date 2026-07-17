# ml/utils.py
import os
import sqlite3

ML_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.abspath(os.path.join(ML_DIR, '../database/users.db'))

def get_base_showroom_price(brand, model, variant):
    """
    Looks up the base showroom price from the database specs table.
    """
    base_price = 1000000.0  # Default 10L fallback
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            SELECT base_showroom_price FROM car_database 
            WHERE brand = ? AND model = ? AND variant = ? LIMIT 1
        ''', (brand, model, variant))
        row = cursor.fetchone()
        conn.close()
        if row:
            base_price = float(row[0])
    except Exception as e:
        print("SQL base price query warning:", e)
    return base_price

def get_car_airbags_spec(brand, model, variant):
    """
    Looks up the number of airbags from the specs table.
    """
    airbags = 2  # Default fallback
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            SELECT airbags FROM car_database 
            WHERE brand = ? AND model = ? AND variant = ? LIMIT 1
        ''', (brand, model, variant))
        row = cursor.fetchone()
        conn.close()
        if row and row[0] is not None:
            airbags = int(row[0])
    except Exception as e:
        print("SQL airbags query warning:", e)
    return airbags

def rule_based_fallback_valuation(data):
    """
    Rule-based valuation engine used as a fallback if ML model is missing or fails.
    """
    brand = data.get('brand', '').strip()
    model_name = data.get('model', '').strip()
    variant = data.get('variant', '').strip()
    mfg_year = int(data.get('manufacturing_year', 2022))
    kms = int(data.get('kilometers_driven', 30000))
    owner_number = int(data.get('owner_number', 1))
    
    engine_cond = data.get('engine_condition', 'Good')
    gearbox_cond = data.get('gearbox_condition', 'Good')
    brake_cond = data.get('brake_condition', 'Good')
    tyre_cond = data.get('tyre_condition', 'Good')
    accident_history = data.get('accident_history', 'No')
    rc_available = data.get('rc_available', 'Yes')
    insurance = data.get('insurance', 'Comprehensive')
    
    # 1. Fetch base price
    base_price = get_base_showroom_price(brand, model_name, variant)
    
    # 2. Apply rule factors
    age = 2026 - mfg_year
    age_factor = max(0.12, (0.88) ** age)
    kms_factor = max(0.50, 1.0 - (kms * 0.0000035))
    
    owner_factors = {1: 1.0, 2: 0.88, 3: 0.75, 4: 0.60}
    owner_factor = owner_factors.get(owner_number, 0.50)
    
    cond_factor = 1.0
    if engine_cond == "Needs Repair": cond_factor -= 0.12
    if tyre_cond == "Needs Repair": cond_factor -= 0.05
    if accident_history == "Major Collision": cond_factor -= 0.25
    elif accident_history == "Flood Damage": cond_factor -= 0.50
    
    # Calculate target price
    predicted_val = base_price * age_factor * kms_factor * owner_factor * cond_factor
    predicted_val = max(base_price * 0.05, min(base_price * 0.95, predicted_val))
    final_rs = round(predicted_val)
    
    # Calculate output parameters matching standard ML return format
    low_range = round(final_rs * 0.93)
    high_range = round(final_rs * 1.07)
    expected_selling = round(final_rs * 1.02)
    depreciation_percentage = max(5.0, min(95.0, (1.0 - (final_rs / base_price)) * 100.0))
    
    health_score = 99
    if engine_cond == "Needs Repair": health_score -= 15
    if gearbox_cond == "Needs Repair": health_score -= 10
    if brake_cond == "Needs Repair": health_score -= 8
    if tyre_cond == "Needs Repair": health_score -= 10
    if accident_history != 'No': health_score -= 25
    health_score = int(max(20, health_score))
    
    ai_score = int(max(20, min(99, health_score)))
    confidence = int(max(40, min(98, 98 - (age * 1.5) - (owner_number * 3.5) - (kms * 0.000005))))
    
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
        
    future_1 = round(final_rs * 0.88)
    future_2 = round(final_rs * 0.77)
    future_3 = round(final_rs * 0.68)
    
    trend_prices = []
    for yr in range(2022, 2027):
        age_at_yr = yr - mfg_year
        if age_at_yr < 0:
            val_at_yr = base_price
        else:
            val_at_yr = final_rs * (1.10 ** age_at_yr)
            val_at_yr = min(base_price, val_at_yr)
        trend_prices.append(round(val_at_yr))
        
    recom = f"This {brand} {model_name} {variant} has been evaluated by our rule-based fallback valuation engine with a health score of {ai_score}/100. It is rated as an '{deal_rating}' in the pre-owned market. "
    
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
