import os
import sys
import sqlite3

# Add parent directory to path to import app
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from app import app, DB_PATH

def test_garage():
    print("Starting Digital Garage integration tests...")
    
    # 1. Initialize Test Client
    app.config['TESTING'] = True
    app.config['WTF_CSRF_ENABLED'] = False
    client = app.test_client()
    
    # Let's clean up any previous manual test vehicles under user_id = 2
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("DELETE FROM cars WHERE user_id = 2")
    conn.commit()
    conn.close()
    print("Cleaned up database cars table for user_id = 2.")

    # 2. Test accessing garage without login (should redirect)
    response = client.get('/garage')
    assert response.status_code == 302, f"Expected 302 redirect for unauthenticated access, got {response.status_code}"
    print("PASS: Unauthenticated access redirected successfully.")

    # 3. Simulate logging in as user_id = 2 (ATHARAV KARMANI)
    with client.session_transaction() as sess:
        sess['user_id'] = 2
        sess['full_name'] = 'ATHARAV KARMANI'
        sess['email'] = 'ak6419@srmist.edu.in'
    print("Simulated session login for ATHARAV KARMANI.")

    # 4. Access garage (should automatically create the sample WagonR vehicle)
    response = client.get('/garage')
    assert response.status_code == 200, f"Expected 200 OK for garage route, got {response.status_code}"
    html_content = response.data.decode('utf-8')
    assert "WagonR" in html_content, "Sample vehicle WagonR not found in garage page HTML!"
    assert "MH02AB4515" in html_content, "Sample registration number MH02AB4515 not found in garage page HTML!"
    print("PASS: Sample WagonR auto-created and rendered successfully on garage page.")

    # 5. Check database content directly
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT id, brand, model, variant, is_garage FROM cars WHERE user_id = 2")
    rows = cursor.fetchall()
    conn.close()
    assert len(rows) == 1, f"Expected 1 car in database for user 2, found {len(rows)}"
    wagon_r_id = rows[0][0]
    print(f"PASS: Verified WagonR (ID: {wagon_r_id}) exists in database.")

    # 6. Test manual addition of a vehicle to the garage
    manual_car_data = {
        'brand': 'Hyundai',
        'model': 'i20',
        'variant': 'Asta 1.2 Petrol',
        'manufacturing_year': '2021',
        'registration_state': 'Karnataka',
        'registration_number': 'KA03MJ7890',
        'fuel_type': 'Petrol',
        'transmission': 'Manual',
        'kilometers_driven': '25000',
        'owner_number': '2',
        'colour': 'Red',
        'engine_capacity': '1197 cc',
        'mileage': '20.3 kmpl',
        'estimated_market_value': '650000',
        'expected_selling_price': '630000',
        'confidence_score': '96',
        'vehicle_health_score': '94',
        'depreciation_percentage': '15',
        'insurance_provider': 'HDFC ERGO',
        'insurance_expiry': '2027-05-20',
        'puc_expiry': '2026-11-12',
        'next_service_date': '2026-09-18'
    }
    
    response = client.post('/garage/add-manual', data=manual_car_data, follow_redirects=True)
    assert response.status_code == 200, f"Expected 200 OK after posting manual vehicle, got {response.status_code}"
    html_content = response.data.decode('utf-8')
    assert "i20" in html_content, "Manually added vehicle 'i20' not found in garage page HTML!"
    assert "KA03MJ7890" in html_content, "Manually added registration KA03MJ7890 not found in garage page HTML!"
    print("PASS: Manually added vehicle immediately appears in the Garage.")

    # 7. Check that database now has 2 cars
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT id, brand, model, variant, is_garage FROM cars WHERE user_id = 2 ORDER BY id ASC")
    rows = cursor.fetchall()
    conn.close()
    assert len(rows) == 2, f"Expected 2 cars in database, found {len(rows)}"
    i20_id = rows[1][0]
    print(f"PASS: Verified both cars exist in database (WagonR ID: {wagon_r_id}, i20 ID: {i20_id}).")

    # 8. Test deleting a vehicle from the garage
    response = client.get(f'/garage/delete/{wagon_r_id}', follow_redirects=True)
    assert response.status_code == 200, f"Expected 200 OK after delete redirect, got {response.status_code}"
    
    # Check that WagonR has been marked is_garage = 0
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT is_garage FROM cars WHERE id = ?", (wagon_r_id,))
    is_garage_status = cursor.fetchone()[0]
    conn.close()
    assert is_garage_status == 0, f"Expected WagonR is_garage to be 0 after removal, got {is_garage_status}"
    print("PASS: Vehicle successfully removed (is_garage set to 0).")

    print("\nALL INTEGRATION TESTS PASSED SUCCESSFULLY! :)")

if __name__ == '__main__':
    test_garage()
