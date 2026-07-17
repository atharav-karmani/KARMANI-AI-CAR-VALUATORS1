import urllib.request
import urllib.error

url = 'http://localhost:5000/report/26/pdf'
try:
    urllib.request.urlopen(url)
except urllib.error.HTTPError as e:
    body = e.read().decode('utf-8')
    print("--- TRACEBACK ---")
    lines = body.split('\n')
    for line in lines:
        if 'app.py' in line or 'pdf_generator.py' in line or 'line ' in line or 'AttributeError' in line:
            print(line.strip())
