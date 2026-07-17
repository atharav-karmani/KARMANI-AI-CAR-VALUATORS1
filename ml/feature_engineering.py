# ml/feature_engineering.py

def apply_feature_engineering(row_dict):
    """
    Feature engineering layer to apply derived transformation steps.
    Currently maps features as-is, but provides a drop-in slot for custom attributes.
    """
    # Example for future expansions:
    # age = 2026 - row_dict.get('Manufacturing Year', 2022)
    # row_dict['Odometer_Per_Year'] = row_dict.get('Kilometers', 30000) / (age + 1)
    
    return row_dict
