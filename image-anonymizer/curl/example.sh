#!/bin/bash
# Image Anonymizer API: cURL example
# Docs: https://ai-engine.net/apis/image-anonymizer

# 1. Image URL (JSON)
curl -X POST \
  'https://image-anonymizer.p.rapidapi.com/anonymize' \
  -H 'x-rapidapi-host: image-anonymizer.p.rapidapi.com' \
  -H "x-rapidapi-key: ${RAPIDAPI_KEY:-YOUR_API_KEY}" \
  -H 'Content-Type: application/json' \
  -d '{"image_url": "https://demo.ai-engine.net/image-anonymizer/sample.jpg", "faces": true, "plates": true, "strength": 6}'

# 2. File upload (multipart): blur only the license plates, e.g. for car listings
# curl -X POST 'https://image-anonymizer.p.rapidapi.com/anonymize' \
#   -H 'x-rapidapi-host: image-anonymizer.p.rapidapi.com' \
#   -H "x-rapidapi-key: ${RAPIDAPI_KEY:-YOUR_API_KEY}" \
#   -F 'image=@photo.jpg' \
#   -F 'faces=false'

# The response contains anonymized_image_url: download it within 24 hours, e.g.
#   curl -o blurred.jpg "<anonymized_image_url>"
