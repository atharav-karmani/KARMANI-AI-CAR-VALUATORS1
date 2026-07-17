import os
import sys
import sqlite3
import json

# Add parent directory to path to import app
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from app import app, DB_PATH

def test_contact_form_and_admin():
    print("Starting Contact Form and Admin Management integration tests...")
    
    # Initialize Test Client
    app.config['TESTING'] = True
    client = app.test_client()
    
    # 1. Clean up existing contact messages to make tests reproducible
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("DELETE FROM contact_messages")
    conn.commit()
    conn.close()
    print("Database contact_messages table cleaned up.")

    # 2. Test accessing contact submit endpoint without CSRF token
    payload = {
        "name": "Test User",
        "email": "test@example.com",
        "subject": "Test Subject",
        "message": "Hello from contact form tests!"
    }
    response = client.post('/api/contact/submit', json=payload)
    assert response.status_code == 400, f"Expected 400 Bad Request on missing CSRF token, got {response.status_code}"
    res_data = json.loads(response.data.decode('utf-8'))
    assert res_data['status'] == 'error'
    assert 'CSRF' in res_data['message']
    print("PASS: Missing CSRF token checked successfully.")

    # 3. Simulate session with CSRF token
    csrf_val = 'test_token_123'
    with client.session_transaction() as sess:
        sess['csrf_token'] = csrf_val
        # Also log in as admin for later admin API tests
        sess['is_admin'] = 1
        sess['user_id'] = 1
        sess['user_name'] = 'System Administrator'
        sess['email'] = 'admin@karmani.com'

    # 4. Test validation: invalid email format
    payload['email'] = 'invalid_email'
    response = client.post(
        '/api/contact/submit',
        json=payload,
        headers={'X-CSRF-Token': csrf_val}
    )
    assert response.status_code == 400, f"Expected 400 Bad Request on invalid email format, got {response.status_code}"
    res_data = json.loads(response.data.decode('utf-8'))
    assert 'email' in res_data['message'].lower()
    print("PASS: Invalid email format check passed.")

    # 5. Test validation: missing required field (subject)
    payload['email'] = 'test@example.com'
    payload['subject'] = ''
    response = client.post(
        '/api/contact/submit',
        json=payload,
        headers={'X-CSRF-Token': csrf_val}
    )
    assert response.status_code == 400, f"Expected 400 Bad Request on missing subject, got {response.status_code}"
    res_data = json.loads(response.data.decode('utf-8'))
    assert 'required' in res_data['message'].lower() or 'fields' in res_data['message'].lower()
    print("PASS: Missing subject validation check passed.")

    # 6. Test successful contact form submit
    payload['subject'] = 'Inquiry Subject'
    response = client.post(
        '/api/contact/submit',
        json=payload,
        headers={'X-CSRF-Token': csrf_val}
    )
    assert response.status_code == 200, f"Expected 200 OK on valid submission, got {response.status_code}"
    res_data = json.loads(response.data.decode('utf-8'))
    assert res_data['status'] == 'success'
    print("PASS: Valid contact inquiry successfully submitted.")

    # 7. Check database content directly
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT id, name, email, subject, message, status FROM contact_messages")
    rows = cursor.fetchall()
    conn.close()
    assert len(rows) == 1, f"Expected exactly 1 contact message row, got {len(rows)}"
    msg_id, name, email, subject, message, status = rows[0]
    assert name == "Test User"
    assert email == "test@example.com"
    assert subject == "Inquiry Subject"
    assert message == "Hello from contact form tests!"
    assert status == "unread"
    print("PASS: Database record verified successfully.")

    # 8. Test admin API list endpoint
    response = client.get('/admin/contact-messages')
    assert response.status_code == 200, f"Expected 200 OK on admin contact messages retrieval, got {response.status_code}"
    res_data = json.loads(response.data.decode('utf-8'))
    assert res_data['status'] == 'success'
    assert len(res_data['messages']) == 1
    assert res_data['messages'][0]['name'] == 'Test User'
    print("PASS: Admin view API returns correct records.")

    # 9. Test admin Mark Read endpoint
    response = client.post(
        f'/admin/contact-messages/mark-read/{msg_id}',
        headers={'X-CSRF-Token': csrf_val}
    )
    assert response.status_code == 200, f"Expected 200 OK on marking message read, got {response.status_code}"
    
    # Re-check database status
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT status FROM contact_messages WHERE id = ?", (msg_id,))
    updated_status = cursor.fetchone()[0]
    conn.close()
    assert updated_status == 'read', f"Expected status 'read', got '{updated_status}'"
    print("PASS: Admin mark read verified successfully.")

    # 10. Test CSV Export endpoint
    response = client.get('/admin/contact-messages/export-csv')
    assert response.status_code == 200, f"Expected 200 OK for CSV Export, got {response.status_code}"
    assert response.mimetype == 'text/csv'
    csv_data = response.data.decode('utf-8')
    assert 'ID,Name,Email,Subject,Message,Submitted At,IP Address,Browser,Status' in csv_data
    assert 'Test User' in csv_data
    print("PASS: CSV Export verified successfully.")

    # 11. Test admin Delete endpoint
    response = client.post(
        f'/admin/contact-messages/delete/{msg_id}',
        headers={'X-CSRF-Token': csrf_val}
    )
    assert response.status_code == 200, f"Expected 200 OK on message deletion, got {response.status_code}"
    
    # Re-check database content
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM contact_messages")
    count_after_del = cursor.fetchone()[0]
    conn.close()
    assert count_after_del == 0, f"Expected 0 messages in DB, got {count_after_del}"
    print("PASS: Admin delete message verified successfully.")

    print("\nALL CONTACT INTEGRATION TESTS PASSED SUCCESSFULLY! :)")

if __name__ == '__main__':
    test_contact_form_and_admin()
