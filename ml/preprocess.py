# ml/preprocess.py
import numpy as np
from ml.utils import get_car_airbags_spec

CATEGORICAL_COLS = [
    'Brand', 'Model', 'Variant', 'Fuel Type', 'Transmission', 'State',
    'Insurance', 'Accident History', 'Service History', 'Engine Condition',
    'Tyre Condition', 'Battery', 'Sunroof', 'Colour', 'Modification'
]

NUMERICAL_COLS = [
    'Manufacturing Year', 'Registration Year', 'Owner Number', 'Kilometers',
    'Interior Condition', 'Exterior Condition', 'Seats', 'Airbags', 'Body Quality'
]

def map_raw_data_to_features(data):
    """
    Maps raw data dictionary (from valuation form) to standard feature names.
    """
    brand = data.get('brand', 'Maruti Suzuki')
    model = data.get('model', 'Swift')
    variant = data.get('variant', 'LXi')
    
    # Airbags lookup from database if not explicitly set
    airbags = data.get('airbags')
    if airbags is None or airbags == '':
        airbags = get_car_airbags_spec(brand, model, variant)
    else:
        airbags = int(airbags)
        
    mapped = {
        'Brand': brand,
        'Model': model,
        'Variant': variant,
        'Manufacturing Year': int(data.get('manufacturing_year', 2022)),
        'Registration Year': int(data.get('registration_year', 2022)),
        'Fuel Type': data.get('fuel_type', 'Petrol'),
        'Transmission': data.get('transmission', 'Manual'),
        'State': data.get('registration_state', 'MH'),
        'Kilometers': int(data.get('kilometers_driven', 30000)),
        'Owner Number': int(data.get('owner_number', 1)),
        'Insurance': data.get('insurance', 'Comprehensive'),
        'Accident History': data.get('accident_history', 'No'),
        'Service History': data.get('service_history', 'Authorized Dealer'),
        'Engine Condition': data.get('engine_condition', 'Good'),
        'Tyre Condition': data.get('tyre_condition', 'Good'),
        'Battery': data.get('battery_condition', 'Good'),
        'Sunroof': data.get('sunroof', 'No'),
        'Colour': data.get('colour', 'White'),
        'Modification': data.get('modifications', 'Stock Vehicle'),
        
        'Interior Condition': int(data.get('inner_body_score', 80)),
        'Exterior Condition': int(data.get('outer_body_score', 80)),
        'Seats': int(data.get('seat_quality_score', 80)),
        'Airbags': airbags,
        'Body Quality': int(data.get('outer_body_score', 80))
    }
    return mapped

def preprocess_features(data, encoders, feature_engine=None):
    """
    Maps raw data dictionary into categorical code values and numericals,
    then applies feature engineering if provided.
    """
    mapped = map_raw_data_to_features(data)
    
    # 1. Encode categorical columns using label encoders mapping
    encoded_row = {}
    for col in CATEGORICAL_COLS:
        val = str(mapped[col]).strip()
        vocab = encoders.get(col, {})
        # Fallback to __unknown__ key, or 0 if missing
        code = vocab.get(val, vocab.get('__unknown__', 0))
        encoded_row[col] = code
        
    # 2. Add numerical columns
    for col in NUMERICAL_COLS:
        encoded_row[col] = float(mapped[col])
        
    # Apply optional feature engineering steps
    if feature_engine:
        encoded_row = feature_engine(encoded_row)
        
    # 3. Order features sequentially
    ordered_cols = CATEGORICAL_COLS + NUMERICAL_COLS
    row = [encoded_row[col] for col in ordered_cols]
    
    return np.array([row])
