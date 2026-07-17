# Used Car Valuation ML Subsystem

This directory contains the Machine Learning pipeline responsible for predicting used car market prices across India utilizing a trained Random Forest Regressor model.

## Folder Structure

```
ml/
├── dataset/
│   └── used_cars.csv             # Raw CSV dataset (dropped here or synthesized on the fly)
├── saved_model/
│   ├── model.pkl                 # Trained Random Forest Regressor model
│   ├── label_encoders.pkl        # Categorical maps used during preprocessing
│   └── metadata.json             # Model training parameters & metrics evaluations
├── models/                       # Folder for model extensions (e.g. custom estimators)
├── README.md                     # Documentation file
├── requirements_ml.txt           # Python library dependencies list
├── utils.py                      # Global paths & database lookups / fallback calculator
├── preprocess.py                 # Numerical/Categorical feature mapper
├── feature_engineering.py        # Modular derived attribute calculations
├── evaluate.py                   # Regression metrics evaluator (MAE, RMSE, R2)
├── train_model.py                # Pipeline execution to fit and save the model
└── predict.py                    # Inference coordinator used by Flask with memory caching
```

## Setup & Dependencies

Install dependencies listed in `requirements_ml.txt`:
```bash
pip install -r ml/requirements_ml.txt
```

## Dataset Placement

The pipeline expects a used car training set at `ml/dataset/used_cars.csv` with fields:
- `Brand`, `Model`, `Variant`, `Manufacturing Year`, `Registration Year`, `Fuel Type`, `Transmission`, `State`, `Kilometers`, `Owner Number`, `Insurance`, `Accident History`, `Service History`, `Engine Condition`, `Interior Condition`, `Exterior Condition`, `Tyre Condition`, `Battery`, `Seats`, `Airbags`, `Body Quality`, `Sunroof`, `Colour`, `Modification`, and target variable `Selling Price`.

*Note: If the CSV file is missing, the training pipeline will automatically synthesize a realistic used car dataset based on active showroom prices in the SQLite database and export it to the target CSV path.*

## How to Train / Retrain Model

To run the training pipeline, fit the model, and export model objects:
```bash
python ml/train_model.py
```

## Inference & Fallback

The inference code is invoked by Flask via `ml/predict.py`. 
- **Caching**: The model objects are loaded lazily and cached in-memory inside the active web worker.
- **Fail-safe Fallback**: If `model.pkl` is missing, or a runtime error occurs during ML inference, the predictor automatically delegates request calls to `ml.utils.rule_based_fallback_valuation` to prevent any application crash.
