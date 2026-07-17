import sqlite3
import urllib.request
import urllib.parse
import json

DB_PATH = 'database/users.db'

def test_local_endpoints():
    print("--- RUNNING AUTOMATED VALUATION SPEC & PDF TESTS ---")
    
    # 1. Test database query for cars to get a valid ID for PDF generation
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT id, brand, model, variant FROM cars ORDER BY id DESC LIMIT 1")
    car_row = cursor.fetchone()
    
    # 2. Query a valid catalog variant directly from car_database
    cursor.execute("SELECT brand, model, variant FROM car_database LIMIT 1")
    cat_row = cursor.fetchone()
    conn.close()
    
    if not car_row:
        print("Warning: No cars found in the database. Inserting dummy car for testing...")
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO cars (
                user_id, brand, model, variant, manufacturing_year, purchase_year, registration_year,
                registration_state, registration_number, fuel_type, transmission, kilometers_driven,
                owner_number, estimated_market_value, expected_selling_price, fair_price_low,
                fair_price_high, confidence_score, vehicle_health_score, depreciation_percentage,
                is_saved, created_at
            ) VALUES (
                1, 'Hyundai', 'Creta', '1.6 SX', 2018, 2018, 2018,
                'mh', 'MH12AB1234', 'Petrol', 'Manual', 45000,
                1, 850000, 900000, 800000,
                900000, 92, 91, 15,
                1, '2026-07-16'
            )
        """)
        conn.commit()
        # Query again
        cursor.execute("SELECT id, brand, model, variant FROM cars ORDER BY id DESC LIMIT 1")
        car_row = cursor.fetchone()
        conn.close()
        
    car_id, brand, model, variant = car_row
    print(f"Testing PDF generation with Car ID: {car_id} ({brand} {model} {variant})")
    
    cat_brand, cat_model, cat_variant = cat_row or ('Maruti Suzuki', 'Zen', 'LX')
    print(f"Testing API Spec with catalog entry: {cat_brand} {cat_model} {cat_variant}")
    
    # 3. Test API Spec
    try:
        url = f"http://localhost:5000/api/spec?brand={urllib.parse.quote(cat_brand)}&model={urllib.parse.quote(cat_model)}&variant={urllib.parse.quote(cat_variant)}"
        req = urllib.request.urlopen(url, timeout=10)
        res_data = json.loads(req.read().decode())
        print(f"API Spec HTTP Status: {req.status}")
        
        spec = res_data.get('spec', {})
        print("Verifying 16 Safety & Comfort parameters presence in API response:")
        params = [
            'abs', 'airbags', 'sunroof', 'cruise_control', 'reverse_camera',
            'android_auto', 'apple_carplay', 'esp', 'tpms', 'hill_assist',
            'fog_lamps', 'adas', 'power_steering', 'automatic_climate_control',
            'traction_control', 'parking_sensors'
        ]
        all_present = True
        for p in params:
            val = spec.get(p)
            print(f"  - {p}: {val}")
            if val is None:
                all_present = False
        
        assert all_present, "Some safety/comfort parameters are missing!"
        print("Success: All 16 safety & comfort parameters are verified in spec response!")
        
    except Exception as e:
        print(f"FAIL: /api/spec test encountered error: {e}")
        return False
        
    # 4. Test PDF download endpoint
    try:
        pdf_url = f"http://localhost:5000/report/{car_id}/pdf"
        req = urllib.request.urlopen(pdf_url, timeout=15)
        content_type = req.info().get_content_type()
        pdf_bytes = req.read()
        
        print(f"PDF Endpoint HTTP Status: {req.status}")
        print(f"PDF Content-Type: {content_type}")
        print(f"PDF File Size: {len(pdf_bytes)} bytes")
        
        assert content_type == 'application/pdf', f"Expected PDF type, got {content_type}"
        assert pdf_bytes.startswith(b'%PDF-'), "PDF content does not start with %PDF- header!"
        print("Success: Valuation Report PDF generates and downloads successfully!")
        
    except Exception as e:
        print(f"FAIL: /report/pdf test encountered error: {e}")
        return False
        
    # 5. Test Certificate download endpoint
    try:
        cert_url = f"http://localhost:5000/report/{car_id}/certificate"
        req = urllib.request.urlopen(cert_url, timeout=15)
        content_type = req.info().get_content_type()
        cert_bytes = req.read()
        
        print(f"Certificate Endpoint HTTP Status: {req.status}")
        print(f"Certificate Content-Type: {content_type}")
        print(f"Certificate File Size: {len(cert_bytes)} bytes")
        
        assert content_type == 'application/pdf', f"Expected PDF type, got {content_type}"
        assert cert_bytes.startswith(b'%PDF-'), "Certificate content does not start with %PDF- header!"
        print("Success: Valuation Certificate PDF generates and downloads successfully!")
        
    except Exception as e:
        print(f"FAIL: /report/certificate test encountered error: {e}")
        return False
        
    print("\n--- ALL VALUATED SPECS AND REPORTLAB PDF VERIFICATION TESTS PASSED ---")
    return True

if __name__ == '__main__':
    test_local_endpoints()
