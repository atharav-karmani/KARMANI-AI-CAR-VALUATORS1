import os
import sys

# Add parent directory to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from app import app

def test_homepage():
    print("Running Homepage Redesign verification tests...")
    
    app.config['TESTING'] = True
    client = app.test_client()
    
    response = client.get('/')
    assert response.status_code == 200, f"Expected 200 OK, got {response.status_code}"
    html = response.data.decode('utf-8')
    
    # Check Section containers
    assert 'class="hero-banner-container"' in html or 'campaign-banner' in html, "Campaign Banner section missing"
    assert 'hero-glass-card' in html or 'hero-card' in html, "Floating Hero Card missing"
    assert 'live-stats-strip' in html, "Live Statistics Strip missing"
    assert 'why-karman' in html, "Why Choose KARMAN AI section missing"
    assert 'core-features' in html, "Core Features section missing"
    assert 'workflow-timeline' in html or 'how-it-works' in html, "AI Workflow timeline missing"
    assert 'testimonial' in html, "Testimonials missing"
    assert 'marquee' in html, "Brands Marquee missing"
    assert 'cta-section' in html or 'valuation-cta' in html, "CTA section missing"
    assert '<footer' in html or 'class="footer"' in html, "Footer missing"
    
    # Check Valuation Form elements presence
    assert 'id="valuation-form"' in html, "Valuation Form missing"
    assert 'id="car-brand"' in html, "car-brand select missing"
    assert 'id="car-model"' in html, "car-model select missing"
    assert 'id="car-variant"' in html, "car-variant select missing"
    assert 'id="car-year"' in html, "car-year select missing"
    assert 'id="car-state"' in html, "car-state select missing"
    
    print("PASS: Homepage Redesign structural verification tests passed successfully!")

if __name__ == '__main__':
    test_homepage()
