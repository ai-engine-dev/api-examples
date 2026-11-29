// Image Anonymizer API: JavaScript (Node.js 18+) example
// Blurs faces and license plates, prints the blurred areas and saves the blurred image.
//
//   node example.mjs photo.jpg     # your own photo
//   node example.mjs               # a sample street photo (by URL)
//
// Docs: https://ai-engine.net/apis/image-anonymizer

import { readFile, writeFile } from "node:fs/promises";
import { basename, extname } from "node:path";

const HOST = "image-anonymizer.p.rapidapi.com";
const URL = `https://${HOST}/anonymize`;
const SAMPLE = "https://demo.ai-engine.net/image-anonymizer/sample.jpg";
const headers = {
  "x-rapidapi-host": HOST,
  "x-rapidapi-key": process.env.RAPIDAPI_KEY || "YOUR_API_KEY",
};

const file = process.argv[2];
let response;
if (file) {
  // File upload (multipart/form-data)
  const form = new FormData();
  form.append("image", new Blob([await readFile(file)]), basename(file));
  form.append("strength", "6");
  response = await fetch(URL, { method: "POST", headers, body: form });
} else {
  // Public image URL (JSON)
  response = await fetch(URL, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ image_url: SAMPLE, faces: true, plates: true, strength: 6 }),
  });
}

const body = await response.json();
if (!response.ok) {
  console.error(`Error ${response.status}: ${body.error ?? JSON.stringify(body)}`);
  process.exit(1);
}

const { result } = body;
console.log("Blurred:", result.counts, `(${result.width}x${result.height})`);
for (const r of result.regions) {
  const b = r.box;
  console.log(`  ${r.type.padEnd(5)}  x=${b.x} y=${b.y} ${b.width}x${b.height}  confidence=${r.confidence}`);
}

// The blurred image is available for 24 hours: download it now
const image = await fetch(result.anonymized_image_url);
const out = "anonymized" + extname(new globalThis.URL(result.anonymized_image_url).pathname);
await writeFile(out, Buffer.from(await image.arrayBuffer()));
console.log(`Saved ${out}`);
