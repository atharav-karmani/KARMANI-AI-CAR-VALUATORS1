import unittest
import sys
sys.path.insert(0, '.')
from app import app

class TestNewPages(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True

    def test_about_page(self):
        response = self.app.get('/about')
        self.assertEqual(response.status_code, 200)
        html = response.data.decode('utf-8')
        self.assertIn("About KARMANI AI CAR VALUATORS", html)
        self.assertIn("Our Mission", html)
        self.assertIn("Our Vision", html)
        self.assertIn("Technology Stack", html)

    def test_faq_page(self):
        response = self.app.get('/faq')
        self.assertEqual(response.status_code, 200)
        html = response.data.decode('utf-8')
        self.assertIn("Frequently Asked Questions", html)
        self.assertIn("What is KARMANI AI CAR VALUATORS?", html)
        self.assertIn("How does AI estimate car prices?", html)

    def test_contact_page(self):
        response = self.app.get('/contact')
        self.assertEqual(response.status_code, 200)
        html = response.data.decode('utf-8')
        self.assertIn("Contact KARMANI AI CAR VALUATORS", html)
        self.assertIn("Atharav Karmani", html)
        self.assertIn("Founder & Developer", html)
        self.assertIn("contact-form", html)

if __name__ == '__main__':
    unittest.main()
