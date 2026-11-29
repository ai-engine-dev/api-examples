#!/usr/bin/env python3
"""Image Anonymizer API: Python example.

Blurs faces and license plates, prints the blurred areas and saves the blurred image.

    python3 example.py photo.jpg     # your own photo
    python3 example.py               # a sample street photo (by URL)

Docs: https://ai-engine.net/apis/image-anonymizer
"""

import os
import sys

import requests

HOST = "image-anonymizer.p.rapidapi.com"
URL = f"https://{HOST}/anonymize"
SAMPLE = "https://demo.ai-engine.net/image-anonymizer/sample.jpg"

headers = {
    "x-rapidapi-host": HOST,
    "x-rapidapi-key": os.environ.get("RAPIDAPI_KEY", "YOUR_API_KEY"),
}
options = {"faces": True, "plates": True, "strength": 6}

if len(sys.argv) > 1:
    # File upload (multipart/form-data)
    with open(sys.argv[1], "rb") as f:
        response = requests.post(URL, headers=headers, files={"image": f}, data=options)
else:
    # Public image URL (JSON)
    response = requests.post(URL, headers=headers, json={"image_url": SAMPLE, **options})

body = response.json()
if response.status_code != 200:
    sys.exit(f"Error {response.status_code}: {body.get('error', body)}")

result = body["result"]
print(f"Blurred: {result['counts']}  ({result['width']}x{result['height']})")
for region in result["regions"]:
    box = region["box"]
    print(f"  {region['type']:5}  x={box['x']} y={box['y']} {box['width']}x{box['height']}  "
          f"confidence={region['confidence']}")

# The blurred image is available for 24 hours: download it now
url = result["anonymized_image_url"]
out = "anonymized" + os.path.splitext(url)[1]
with open(out, "wb") as f:
    f.write(requests.get(url, timeout=30).content)
print(f"Saved {out}")
