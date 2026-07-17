import unittest
import sys
sys.path.insert(0, '.')
from app import app, DB_PATH
import sqlite3

class TestReportPage(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True

    def test_report_page_rendering(self):
        # Perform session login mock for user_id = 2
        with self.app.session_transaction() as sess:
            sess['user_id'] = 2
            sess['user_email'] = 'ak6419@srmist.edu.in'
            sess['user_name'] = 'ATHARAV KARMANI'

        response = self.app.get('/report/8')
        print("Status code:", response.status_code)
        
        # Verify 200 OK
        self.assertEqual(response.status_code, 200)
        
        html = response.data.decode('utf-8')
        
        # Verify elements are present
        self.assertIn("AI VEHICLE APPRAISAL REPORT", html)
        self.assertIn("REP-2026-8", html)
        self.assertIn("Key Performance Scorecards", html)
        self.assertIn("Health Score", html)
        self.assertIn("AI Confidence", html)
        self.assertIn("Document Verification Badges", html)
        self.assertIn("Vehicle Specifications", html)
        self.assertIn("Neural AI Appraisal Metrics", html)
        self.assertIn("Verify Report Authenticity", html)
        self.assertIn("Authorized Auditor Signatory", html)
        self.assertIn("Download PDF", html)
        
        print("SUCCESS: Final AI Appraisal Report rendered successfully with light premium theme!")

if __name__ == '__main__':
    unittest.main()
