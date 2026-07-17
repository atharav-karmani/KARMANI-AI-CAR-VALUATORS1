import unittest
import sys
sys.path.insert(0, '.')
from app import app

class TestHomepageBanner(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True

    def test_banner_rendering(self):
        response = self.app.get('/')
        self.assertEqual(response.status_code, 200)
        html = response.data.decode('utf-8')
        
        # Verify new banner layout elements are present
        self.assertIn("hero-banner-container", html)
        self.assertIn("hero-banner-image", html)
        self.assertIn("/static/images/hero-banner.jpg", html)
        self.assertIn("loading=\"lazy\"", html)
        
        # Verify restored overlapping elements are present
        self.assertIn("Know Your Car's <br>", html)
        self.assertIn("True Market Value", html)
        self.assertIn("AI Powered | Trusted by Thousands", html)
        self.assertIn("luxury-car-svg", html)
        self.assertIn("floating-card card-value", html)
        self.assertIn("floating-card card-accuracy", html)
        self.assertIn("floating-card card-score", html)
        self.assertIn("floating-card card-report", html)
        
        print("SUCCESS: Homepage Hero banner and overlapping elements successfully verified!")

if __name__ == '__main__':
    unittest.main()
