# Image Anonymizer

Blur faces and license plates in photos, from any country and in any script, and get back the blurred image with the position of every blurred area.

- **Endpoint**: `POST https://image-anonymizer.p.rapidapi.com/anonymize`
- **Parameters**: `image` (file or base64) or `image_url`, and optional `faces`, `plates` (true/false), `strength` (1 to 10)
- **Response**: JSON with counts, regions (type, box in pixels, confidence), width, height and anonymized_image_url (link to the blurred image, available for 24 hours)
- [RapidAPI Page](https://rapidapi.com/ai-engine-ai-engine-default/api/image-anonymizer)
- [Full Documentation](https://ai-engine.net/apis/image-anonymizer?utm_source=github&utm_medium=referral&utm_campaign=api-examples)

## Examples

| Language | File | What it shows |
|----------|------|---------------|
| cURL | [curl/example.sh](curl/example.sh) | Image URL (JSON) and file upload (multipart) |
| Python | [python/example.py](python/example.py) | Upload a photo, print the blurred areas, save the blurred image |
| JavaScript | [javascript/example.mjs](javascript/example.mjs) | Same with Node.js 18+ (`fetch`) |

```bash
export RAPIDAPI_KEY="your_api_key"
python3 image-anonymizer/python/example.py photo.jpg    # or no argument: a sample street photo
node image-anonymizer/javascript/example.mjs photo.jpg
```

## Getting an API Key

1. Go to [Image Anonymizer on RapidAPI](https://rapidapi.com/ai-engine-ai-engine-default/api/image-anonymizer)
2. Click **Subscribe** (free plan: 30 images a month)
3. Copy your API key and set it in `RAPIDAPI_KEY`, or replace `YOUR_API_KEY` in the examples
