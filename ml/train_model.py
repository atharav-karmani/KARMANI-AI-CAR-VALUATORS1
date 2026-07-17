# ml/train_model.py
import os
import json
import sqlite3
import random
import datetime
import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from ml.preprocess import CATEGORICAL_COLS, NUMERICAL_COLS
from ml.evaluate import calculate_metrics
from ml.utils import DB_PATH

ML_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_DIR = os.path.join(ML_DIR, 'dataset')
SAVED_MODEL_DIR = os.path.join(ML_DIR, 'saved_model')

os.makedirs(DATASET_DIR, exist_ok=True)
os.makedirs(SAVED_MODEL_DIR, exist_ok=True)

CSV_PATH = os.path.join(DATASET_DIR, 'used_cars.csv')
MODEL_PATH = os.path.join(SAVED_MODEL_DIR, 'model.pkl')
ENCODER_PATH = os.path.join(SAVED_MODEL_DIR, 'label_encoders.pkl')
METADATA_PATH = os.path.join(SAVED_MODEL_DIR, 'metadata.json')

def synthesize_dataset():
    """
    Connects to database, reads vehicle specs, and synthesizes a used car dataset
    if used_cars.csv is missing.
    """
    print("used_cars.csv not found under dataset/. Synthesizing used car dataset from active SQLite specifications...")
    if not os.path.exists(DB_PATH):
        raise FileNotFoundError(f"Active SQLite database not found at {DB_PATH} to run synthesis.")
        
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute('''
        SELECT brand, model, variant, fuel_type, transmission, seating_capacity, airbags, base_showroom_price 
        FROM car_database
    ''')
    specs = cursor.fetchall()
    conn.close()
    
    if not specs:
        raise ValueError("No vehicle specs found in car_database table.")
        
    random.seed(42)
    data_list = []
    
    insurance_options = ['Comprehensive', 'Third Party', 'Zero Dep', 'Expired']
    accident_options = ['No', 'Minor Scratches', 'Major Collision', 'Flood Damage']
    service_options = ['Authorized Dealer', 'Local Mechanic', 'None']
    condition_options = ['Excellent', 'Good', 'Fair', 'Needs Repair']
    colors = ['White', 'Silver', 'Black', 'Blue', 'Grey', 'Red']
    states = ['MH', 'DL', 'KA', 'TN', 'HR', 'UP', 'GJ', 'KL', 'AP', 'TS']
    mod_options = ['Stock Vehicle', 'Alloys', 'Modified']
    sunroof_options = ['Yes', 'No']
    
    # Generate 2 samples per specification row to yield a rich dataset of ~60k samples
    for spec in specs:
        brand, model_name, variant, fuel, trans, seating, airbags, base_price = spec
        base_price = float(base_price)
        airbags = int(airbags) if airbags is not None else 2
        seating = int(seating) if seating is not None else 5
        
        for _ in range(2):
            mfg_year = random.randint(2010, 2026)
            reg_year = random.randint(mfg_year, min(2026, mfg_year + 1))
            kms = random.randint(2000, 180000)
            owners = random.randint(1, 4)
            insurance = random.choice(insurance_options)
            accident = random.choice(accident_options)
            service = random.choice(service_options)
            engine = random.choice(condition_options)
            tyre = random.choice(condition_options)
            battery = random.choice(condition_options)
            color = random.choice(colors)
            modification = random.choice(mod_options)
            sunroof = random.choice(sunroof_options)
            state = random.choice(states)
            
            outer_body = random.randint(45, 100)
            inner_body = random.randint(45, 100)
            seats_quality = random.randint(50, 100)
            
            # target price calculation rules
            age = 2026 - mfg_year
            age_factor = max(0.08, (0.88) ** age)
            kms_factor = max(0.45, 1.0 - (kms * 0.0000035))
            
            owner_factors = {1: 1.0, 2: 0.88, 3: 0.75, 4: 0.60}
            owner_factor = owner_factors.get(owners, 0.50)
            
            cond_factor = 1.0
            if engine == "Needs Repair": cond_factor -= 0.15
            if tyre == "Needs Repair": cond_factor -= 0.05
            if battery == "Needs Repair": cond_factor -= 0.02
            if accident == "Major Collision": cond_factor -= 0.25
            elif accident == "Flood Damage": cond_factor -= 0.50
            
            health_factor = 0.85 + (((outer_body + inner_body + seats_quality) / 300.0) * 0.15)
            
            target_val = base_price * age_factor * kms_factor * owner_factor * cond_factor * health_factor
            target_val = max(base_price * 0.05, min(base_price * 0.95, target_val))
            
            data_list.append({
                'Brand': brand, 'Model': model_name, 'Variant': variant,
                'Manufacturing Year': mfg_year, 'Registration Year': reg_year,
                'Fuel Type': fuel, 'Transmission': trans, 'State': state,
                'Kilometers': kms, 'Owner Number': owners, 'Insurance': insurance,
                'Accident History': accident, 'Service History': service,
                'Engine Condition': engine, 'Interior Condition': inner_body,
                'Exterior Condition': outer_body, 'Tyre Condition': tyre,
                'Battery': battery, 'Seats': seats_quality, 'Airbags': airbags,
                'Body Quality': outer_body, 'Sunroof': sunroof, 'Colour': color,
                'Modification': modification, 'Selling Price': round(target_val)
            })
            
    df = pd.DataFrame(data_list)
    df.to_csv(CSV_PATH, index=False)
    print(f"Synthesized used car dataset saved to {CSV_PATH} with {len(df)} samples.")
    return df

def get_regressor_model(model_name='random_forest'):
    """
    Modular selector allowing easy drop-in of XGBoost, LightGBM or CatBoost.
    """
    model_name = model_name.lower().strip()
    if model_name == 'random_forest':
        return RandomForestRegressor(n_estimators=50, max_depth=12, random_state=42, n_jobs=-1)
    elif model_name == 'xgboost':
        try:
            from xgboost import XGBRegressor
            return XGBRegressor(n_estimators=100, max_depth=6, random_state=42, n_jobs=-1)
        except ImportError:
            print("XGBoost library missing. Defaulting to Random Forest Regressor...")
            return RandomForestRegressor(n_estimators=50, max_depth=12, random_state=42, n_jobs=-1)
    elif model_name == 'lightgbm':
        try:
            from lightgbm import LGBMRegressor
            return LGBMRegressor(n_estimators=100, max_depth=6, random_state=42, n_jobs=-1)
        except ImportError:
            print("LightGBM library missing. Defaulting to Random Forest Regressor...")
            return RandomForestRegressor(n_estimators=50, max_depth=12, random_state=42, n_jobs=-1)
    else:
        raise ValueError(f"Model model_name '{model_name}' is not supported.")

def train(model_choice='random_forest'):
    # Load dataset
    if os.path.exists(CSV_PATH):
        print(f"Loading pre-owned used car dataset from {CSV_PATH}...")
        df = pd.read_csv(CSV_PATH)
    else:
        df = synthesize_dataset()
        
    # Preprocessing
    df.drop_duplicates(inplace=True)
    df.dropna(subset=['Selling Price'], inplace=True)
    
    # Impute missing values if any
    for col in CATEGORICAL_COLS:
        df[col] = df[col].fillna(df[col].mode()[0] if not df[col].empty else 'Unknown')
    for col in NUMERICAL_COLS:
        df[col] = df[col].fillna(df[col].median() if not df[col].empty else 0)
        
    # Encode categorical columns
    encoders = {}
    for col in CATEGORICAL_COLS:
        unique_vals = df[col].unique().tolist()
        if '__unknown__' not in unique_vals:
            unique_vals.append('__unknown__')
        val_to_code = {val: idx for idx, val in enumerate(unique_vals)}
        encoders[col] = val_to_code
        df[col] = df[col].map(val_to_code).fillna(val_to_code['__unknown__'])
        
    # Prepare features and target arrays
    features_list = CATEGORICAL_COLS + NUMERICAL_COLS
    X = df[features_list].values
    y = df['Selling Price'].values
    
    # Split dataset 80/20 train/test
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print(f"Training selected model: {model_choice}...")
    model = get_regressor_model(model_choice)
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    metrics = calculate_metrics(y_test, y_pred)
    
    print("=== MODEL EVALUATION METRICS ===")
    print(f"Mean Absolute Error (MAE) : Rs. {metrics['mae']:,.2f}")
    print(f"Root Mean Squared Error   : Rs. {metrics['rmse']:,.2f}")
    print(f"R2 Accuracy Score         : {metrics['r2_score']:.4f}")
    
    # Save artifacts
    print(f"Saving model objects into {SAVED_MODEL_DIR}...")
    joblib.dump(model, MODEL_PATH)
    joblib.dump(encoders, ENCODER_PATH)
    
    metadata = {
        'model_type': model_choice,
        'trained_at': datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        'metrics': metrics,
        'features_count': len(features_list),
        'dataset_samples': len(df)
    }
    with open(METADATA_PATH, 'w') as f:
        json.dump(metadata, f, indent=4)
        
    print("SUCCESS: Model training successfully completed.")

if __name__ == '__main__':
    train()
