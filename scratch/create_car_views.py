import os

IMAGES_DIR = os.path.join(r"c:\Users\ATHARAV KARMANI\OneDrive\Documents\CAR-VALUATION", "static", "images", "cars")
os.makedirs(IMAGES_DIR, exist_ok=True)

# 1. Front View SVG
front_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="100%" height="100%">
    <rect width="100%" height="100%" fill="#0a0f1e" rx="12"/>
    <!-- Tech Grid Background -->
    <path d="M0,50 L400,50 M0,100 L400,100 M0,150 L400,150 M0,200 L400,200 M50,0 L50,250 M100,0 L100,250 M150,0 L150,250 M200,0 L200,250 M250,0 L250,250 M300,0 L300,250 M350,0 L350,250" stroke="#ffffff" stroke-opacity="0.02" stroke-width="1"/>
    
    <!-- Car Front Outline -->
    <path d="M 120 75 C 150 72, 250 72, 280 75 C 310 78, 330 95, 335 125 L 340 160 C 340 170, 330 180, 315 180 C 300 180, 290 170, 290 160 L 290 150 L 110 150 L 110 160 C 110 170, 100 180, 85 180 C 70 180, 60 170, 60 160 L 65 125 C 70 95, 90 78, 120 75 Z" fill="none" stroke="#009DFF" stroke-width="2.5" stroke-linejoin="round"/>
    
    <!-- Windshield -->
    <path d="M 135 85 L 265 85 L 285 112 L 115 112 Z" fill="rgba(0, 157, 255, 0.08)" stroke="#009DFF" stroke-width="1.5" stroke-opacity="0.6"/>
    
    <!-- Grille -->
    <rect x="140" y="125" width="120" height="15" rx="3" fill="none" stroke="#00F0FF" stroke-width="1.5" stroke-opacity="0.8"/>
    <path d="M 150 132 L 250 132" stroke="#00F0FF" stroke-width="1" stroke-dasharray="3,3" stroke-opacity="0.7"/>
    
    <!-- Cyan Neon Headlights -->
    <path d="M 85 120 L 115 120 L 120 128 L 90 128 Z" fill="#00F0FF" filter="drop-shadow(0 0 5px #00F0FF)"/>
    <path d="M 315 120 L 285 120 L 280 128 L 310 128 Z" fill="#00F0FF" filter="drop-shadow(0 0 5px #00F0FF)"/>
    
    <!-- Wheels -->
    <rect x="75" y="178" width="25" height="12" rx="2" fill="#060913" stroke="#009DFF" stroke-width="1.5"/>
    <rect x="300" y="178" width="25" height="12" rx="2" fill="#060913" stroke="#009DFF" stroke-width="1.5"/>
    
    <text x="200" y="215" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#00F0FF" text-anchor="middle" letter-spacing="0.05em">FRONT ELEVATION VIEW</text>
    <text x="200" y="230" font-family="Outfit,sans-serif" font-size="9" fill="rgba(255,255,255,0.3)" text-anchor="middle">KARMANI COMPUTER-AIDED SCHEMATIC</text>
</svg>"""

# 2. Rear View SVG
rear_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="100%" height="100%">
    <rect width="100%" height="100%" fill="#0a0f1e" rx="12"/>
    <path d="M0,50 L400,50 M0,100 L400,100 M0,150 L400,150 M0,200 L400,200 M50,0 L50,250 M100,0 L100,250 M150,0 L150,250 M200,0 L200,250 M250,0 L250,250 M300,0 L300,250 M350,0 L350,250" stroke="#ffffff" stroke-opacity="0.02" stroke-width="1"/>
    
    <!-- Car Rear Outline -->
    <path d="M 120 75 C 150 72, 250 72, 280 75 C 310 78, 330 95, 335 125 L 340 165 C 340 172, 330 178, 315 178 C 300 178, 290 170, 290 160 L 290 152 L 110 152 L 110 160 C 110 170, 100 178, 85 178 C 70 178, 60 172, 60 165 L 65 125 C 70 95, 90 78, 120 75 Z" fill="none" stroke="#FF3366" stroke-width="2.5" stroke-linejoin="round"/>
    
    <!-- Windshield -->
    <path d="M 140 85 L 260 85 L 278 112 L 122 112 Z" fill="rgba(255, 51, 102, 0.08)" stroke="#FF3366" stroke-width="1.5" stroke-opacity="0.6"/>
    
    <!-- Tailgate License Plate Panel -->
    <rect x="150" y="130" width="100" height="20" rx="3" fill="none" stroke="#FF3366" stroke-width="1.5" stroke-opacity="0.8"/>
    <text x="200" y="144" font-family="monospace" font-size="9" font-weight="700" fill="#FF3366" text-anchor="middle" letter-spacing="1">MH-12-KM-2026</text>
    
    <!-- Neon Red Taillights -->
    <path d="M 75 120 L 115 120 L 110 126 L 80 126 Z" fill="#FF3366" filter="drop-shadow(0 0 5px #FF3366)"/>
    <path d="M 325 120 L 285 120 L 290 126 L 320 126 Z" fill="#FF3366" filter="drop-shadow(0 0 5px #FF3366)"/>
    
    <!-- Quad Exhaust Pipes -->
    <rect x="115" y="165" width="20" height="7" rx="1.5" fill="none" stroke="#FF3366" stroke-width="1.2"/>
    <rect x="265" y="165" width="20" height="7" rx="1.5" fill="none" stroke="#FF3366" stroke-width="1.2"/>
    
    <text x="200" y="215" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#FF3366" text-anchor="middle" letter-spacing="0.05em">REAR ELEVATION VIEW</text>
    <text x="200" y="230" font-family="Outfit,sans-serif" font-size="9" fill="rgba(255,255,255,0.3)" text-anchor="middle">KARMANI COMPUTER-AIDED SCHEMATIC</text>
</svg>"""

# 3. Side View SVG
side_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="100%" height="100%">
    <rect width="100%" height="100%" fill="#0a0f1e" rx="12"/>
    <path d="M0,50 L400,50 M0,100 L400,100 M0,150 L400,150 M0,200 L400,200 M50,0 L50,250 M100,0 L100,250 M150,0 L150,250 M200,0 L200,250 M250,0 L250,250 M300,0 L300,250 M350,0 L350,250" stroke="#ffffff" stroke-opacity="0.02" stroke-width="1"/>
    
    <!-- Car Side Silhouette Profile -->
    <path d="M 50 155 L 60 148 C 70 148, 75 140, 75 130 C 75 125, 95 110, 115 110 C 130 110, 150 92, 175 92 L 255 92 C 285 92, 315 105, 325 118 L 340 132 C 350 140, 355 145, 362 148 L 370 155 C 375 158, 370 165, 355 165 L 320 165 C 320 150, 305 138, 290 138 C 275 138, 260 150, 260 165 L 140 165 C 140 150, 125 138, 110 138 C 95 138, 80 150, 80 165 L 55 165 C 48 165, 45 160, 50 155 Z" fill="none" stroke="#00F0FF" stroke-width="2.5" stroke-linejoin="round"/>
    
    <!-- Side Windows -->
    <path d="M 125 114 L 175 97 L 255 97 L 290 114 L 230 114 Z" fill="rgba(0, 240, 255, 0.08)" stroke="#00F0FF" stroke-width="1.5" stroke-opacity="0.6"/>
    
    <!-- Wheel Arch Details & Spokes -->
    <circle cx="110" cy="165" r="24" fill="#060913" stroke="#00F0FF" stroke-width="2"/>
    <circle cx="110" cy="165" r="16" fill="none" stroke="#00F0FF" stroke-width="1.2" stroke-dasharray="3,3"/>
    
    <circle cx="290" cy="165" r="24" fill="#060913" stroke="#00F0FF" stroke-width="2"/>
    <circle cx="290" cy="165" r="16" fill="none" stroke="#00F0FF" stroke-width="1.2" stroke-dasharray="3,3"/>
    
    <text x="200" y="215" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#00F0FF" text-anchor="middle" letter-spacing="0.05em">SIDE PROFILE SCHEMATIC</text>
    <text x="200" y="230" font-family="Outfit,sans-serif" font-size="9" fill="rgba(255,255,255,0.3)" text-anchor="middle">KARMANI COMPUTER-AIDED SCHEMATIC</text>
</svg>"""

# 4. Dashboard View SVG
dash_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="100%" height="100%">
    <rect width="100%" height="100%" fill="#0a0f1e" rx="12"/>
    <path d="M0,50 L400,50 M0,100 L400,100 M0,150 L400,150 M0,200 L400,200 M50,0 L50,250 M100,0 L100,250 M150,0 L150,250 M200,0 L200,250 M250,0 L250,250 M300,0 L300,250 M350,0 L350,250" stroke="#ffffff" stroke-opacity="0.02" stroke-width="1"/>
    
    <!-- Steering Wheel Outline -->
    <circle cx="110" cy="130" r="38" fill="none" stroke="#009DFF" stroke-width="3"/>
    <circle cx="110" cy="130" r="12" fill="none" stroke="#009DFF" stroke-width="1.5"/>
    <path d="M 110 130 L 110 168 M 110 130 L 80 148 M 110 130 L 140 148" stroke="#009DFF" stroke-width="2"/>
    
    <!-- Digital Driver Display Screen -->
    <rect x="75" y="72" width="70" height="28" rx="4" fill="rgba(0, 157, 255, 0.08)" stroke="#009DFF" stroke-width="1.5"/>
    <path d="M 85 86 Q 110 80 135 86" stroke="#00F0FF" stroke-width="2" fill="none" filter="drop-shadow(0 0 3px #00F0FF)"/>
    
    <!-- Central Console infotainment layout screen -->
    <rect x="180" y="85" width="80" height="52" rx="6" fill="rgba(0, 240, 255, 0.05)" stroke="#00F0FF" stroke-width="2"/>
    <path d="M 190 97 C 210 92 230 110 250 102 L 250 128 L 190 128 Z" fill="rgba(0, 240, 255, 0.08)" stroke="#00F0FF" stroke-width="1"/>
    <circle cx="220" cy="110" r="6" fill="none" stroke="#00F0FF" stroke-width="1.5" stroke-dasharray="2,2"/>
    
    <!-- Dashboard main cowl line -->
    <path d="M 40 75 Q 200 68 360 75 L 360 160 Q 200 165 40 160 Z" fill="none" stroke="#009DFF" stroke-width="1.5" stroke-opacity="0.4"/>
    
    <text x="200" y="215" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#00F0FF" text-anchor="middle" letter-spacing="0.05em">DRIVER COCKPIT & DASHBOARD VIEW</text>
    <text x="200" y="230" font-family="Outfit,sans-serif" font-size="9" fill="rgba(255,255,255,0.3)" text-anchor="middle">KARMANI COMPUTER-AIDED SCHEMATIC</text>
</svg>"""

# 5. Interior View SVG
interior_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="100%" height="100%">
    <rect width="100%" height="100%" fill="#0a0f1e" rx="12"/>
    <path d="M0,50 L400,50 M0,100 L400,100 M0,150 L400,150 M0,200 L400,200 M50,0 L50,250 M100,0 L100,250 M150,0 L150,250 M200,0 L200,250 M250,0 L250,250 M300,0 L300,250 M350,0 L350,250" stroke="#ffffff" stroke-opacity="0.02" stroke-width="1"/>
    
    <!-- Seat Front Layout Outline -->
    <path d="M 100 160 L 100 120 C 100 100, 112 88, 125 88 C 138 88, 150 100, 150 120 L 150 160 Z" fill="none" stroke="#00F0FF" stroke-width="2"/>
    <rect x="110" y="72" width="30" height="15" rx="3" fill="none" stroke="#00F0FF" stroke-width="1.5"/>
    <line x1="120" y1="87" x2="120" y2="72" stroke="#00F0FF" stroke-width="1.5"/>
    <line x1="130" y1="87" x2="130" y2="72" stroke="#00F0FF" stroke-width="1.5"/>
    
    <!-- Seat Rear Layout Outline -->
    <path d="M 230 160 L 230 120 C 230 100, 242 88, 255 88 C 268 88, 280 100, 280 120 L 280 160 Z" fill="none" stroke="#009DFF" stroke-width="2" stroke-opacity="0.7"/>
    <rect x="240" y="72" width="30" height="15" rx="3" fill="none" stroke="#009DFF" stroke-width="1.5" stroke-opacity="0.7"/>
    <line x1="250" y1="87" x2="250" y2="72" stroke="#009DFF" stroke-width="1.5" stroke-opacity="0.7"/>
    <line x1="260" y1="87" x2="260" y2="72" stroke="#009DFF" stroke-width="1.5" stroke-opacity="0.7"/>
    
    <!-- Panoramic Sunroof Skylight Outline -->
    <rect x="130" y="45" width="130" height="18" rx="4" fill="none" stroke="#00F0FF" stroke-width="1.5" stroke-opacity="0.8"/>
    <path d="M 140 54 L 250 54" stroke="#00F0FF" stroke-width="1.2" stroke-dasharray="4,4" stroke-opacity="0.7"/>
    
    <text x="200" y="215" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#00F0FF" text-anchor="middle" letter-spacing="0.05em">INTERIOR CABIN LAYOUT</text>
    <text x="200" y="230" font-family="Outfit,sans-serif" font-size="9" fill="rgba(255,255,255,0.3)" text-anchor="middle">KARMANI COMPUTER-AIDED SCHEMATIC</text>
</svg>"""

# 6. Main Vehicle Thumbnail SVG
thumb_svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="100%" height="100%">
    <rect width="100%" height="100%" fill="#0a0f1e" rx="12"/>
    <path d="M0,50 L400,50 M0,100 L400,100 M0,150 L400,150 M0,200 L400,200 M50,0 L50,250 M100,0 L100,250 M150,0 L150,250 M200,0 L200,250 M250,0 L250,250 M300,0 L300,250 M350,0 L350,250" stroke="#ffffff" stroke-opacity="0.02" stroke-width="1"/>
    
    <!-- Neon Vehicle Wireframe Model Isometric Three-quarter view -->
    <path d="M 90 140 L 150 115 L 290 115 L 340 140 C 350 148, 340 162, 310 162 L 130 162 C 100 162, 85 148, 90 140 Z" fill="none" stroke="#00F0FF" stroke-width="2" stroke-linejoin="round"/>
    
    <path d="M 160 115 L 200 90 L 260 90 L 290 115 M 200 90 L 225 115 M 260 90 L 275 115" stroke="#009DFF" stroke-width="1.5" stroke-opacity="0.8"/>
    
    <circle cx="140" cy="162" r="18" fill="#060913" stroke="#00F0FF" stroke-width="2"/>
    <circle cx="140" cy="162" r="8" fill="none" stroke="#009DFF" stroke-width="1.5"/>
    
    <circle cx="280" cy="162" r="18" fill="#060913" stroke="#00F0FF" stroke-width="2"/>
    <circle cx="280" cy="162" r="8" fill="none" stroke="#009DFF" stroke-width="1.5"/>
    
    <text x="200" y="215" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#00F0FF" text-anchor="middle" letter-spacing="0.05em">AUTONOMOUS 3D WIREFRAME</text>
    <text x="200" y="230" font-family="Outfit,sans-serif" font-size="9" fill="rgba(255,255,255,0.3)" text-anchor="middle">KARMANI AI CAR VALUATORS PLATFORM</text>
</svg>"""

with open(os.path.join(IMAGES_DIR, "front_view.svg"), "w", encoding="utf-8") as f:
    f.write(front_svg)
with open(os.path.join(IMAGES_DIR, "rear_view.svg"), "w", encoding="utf-8") as f:
    f.write(rear_svg)
with open(os.path.join(IMAGES_DIR, "side_view.svg"), "w", encoding="utf-8") as f:
    f.write(side_svg)
with open(os.path.join(IMAGES_DIR, "dashboard_view.svg"), "w", encoding="utf-8") as f:
    f.write(dash_svg)
with open(os.path.join(IMAGES_DIR, "interior_view.svg"), "w", encoding="utf-8") as f:
    f.write(interior_svg)
with open(os.path.join(IMAGES_DIR, "thumbnail.svg"), "w", encoding="utf-8") as f:
    f.write(thumb_svg)

print("Generated premium vehicle outline SVGs successfully.")
