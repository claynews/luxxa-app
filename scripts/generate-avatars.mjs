/**
 * Generate avatar images for all 12 characters via ComfyUI endpoint.
 * Run: node scripts/generate-avatars.mjs
 */

const API_KEY = process.env.RUNPOD_API_KEY;
const ENDPOINT = process.env.COMFYUI_ENDPOINT_ID || "a035xmgmuew2sp";

if (!API_KEY) {
  console.error("RUNPOD_API_KEY env var is required. Set it in .env.local");
  process.exit(1);
}
const BASE = `https://api.runpod.ai/v2/${ENDPOINT}`;

import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const AVATAR_DIR = join(__dirname, "..", "public", "avatars");

const NEGATIVE = "cartoon, anime, drawing, painting, blurry, deformed, ugly, extra fingers, bad hands, bad anatomy, watermark, text, low quality, CGI, plastic skin, mannequin";

const characters = [
  { id: "valentina", prompt: "professional portrait photograph of a 19-year-old Latina woman, long dark wavy hair, olive skin, curvy athletic body, brown eyes, looking at camera with confident smile, soft studio lighting, shallow depth of field, warm skin tones, detailed skin texture, photorealistic, 8k" },
  { id: "serena", prompt: "professional portrait photograph of a 24-year-old Black woman, dark skin, braided hair, toned athletic body, brown eyes, confident expression, fitness studio background, soft studio lighting, shallow depth of field, detailed skin texture, photorealistic, 8k" },
  { id: "jade", prompt: "professional portrait photograph of an 18-year-old pale goth woman, jet black straight hair, green eyes, dark eye makeup, nose piercing, lip piercing, wearing black, moody lighting, shallow depth of field, detailed skin texture, photorealistic, 8k" },
  { id: "brooke", prompt: "professional portrait photograph of a 19-year-old blonde woman, blue eyes, tanned skin, long straight blonde hair, bright California beach girl smile, sundress, warm golden lighting, shallow depth of field, detailed skin texture, photorealistic, 8k" },
  { id: "mia", prompt: "professional portrait photograph of a 22-year-old Asian woman, petite, straight black shoulder-length hair, dark brown eyes, light skin, glasses, shy smile, library background, soft natural lighting, shallow depth of field, detailed skin texture, photorealistic, 8k" },
  { id: "carmen", prompt: "professional portrait photograph of a 34-year-old Latina woman, thick curvy body, long layered brown hair, brown eyes, olive skin, confident mature look, yoga studio background, warm lighting, shallow depth of field, detailed skin texture, photorealistic, 8k" },
  { id: "natasha", prompt: "professional portrait photograph of a 28-year-old Russian woman, tall slim body, long straight platinum blonde hair, ice blue eyes, fair skin, high fashion model look, elegant, studio lighting, shallow depth of field, detailed skin texture, photorealistic, 8k" },
  { id: "diane", prompt: "professional portrait photograph of a 46-year-old woman, voluptuous body, shoulder-length brunette hair, hazel eyes, warm skin, friendly warm smile, cozy home background, soft natural lighting, shallow depth of field, detailed skin texture, photorealistic, 8k" },
  { id: "evelyn", prompt: "professional portrait photograph of a 62-year-old elegant woman, silver gray hair in stylish bob, green eyes, fair skin, slim fit body, sophisticated classy look, pearl earrings, soft studio lighting, shallow depth of field, detailed skin texture, photorealistic, 8k" },
  { id: "luna", prompt: "professional portrait photograph of a 20-year-old alt e-girl, dyed purple messy hair, tattoos on arms, nose ring, curvy body, hazel eyes, playful expression, neon-lit room background, colorful lighting, shallow depth of field, detailed skin texture, photorealistic, 8k" },
  { id: "kira", prompt: "professional portrait photograph of a 26-year-old Irish woman, long wavy red hair, freckles across nose and cheeks, green eyes, fair skin, athletic curvy body, sarcastic smirk, bar background, warm ambient lighting, shallow depth of field, detailed skin texture, photorealistic, 8k" },
  { id: "sophie", prompt: "professional portrait photograph of a 19-year-old woman, long straight brunette hair, big brown doe eyes, petite body, light skin, innocent sweet smile, soft pastel outfit, natural outdoor lighting, shallow depth of field, detailed skin texture, photorealistic, 8k" },
];

async function submitJob(prompt) {
  const workflow = {
    "1": { class_type: "CheckpointLoaderSimple", inputs: { ckpt_name: "epicrealism-xl.safetensors" } },
    "2": { class_type: "CLIPTextEncode", inputs: { text: prompt, clip: ["1", 1] } },
    "3": { class_type: "CLIPTextEncode", inputs: { text: NEGATIVE, clip: ["1", 1] } },
    "7": { class_type: "EmptyLatentImage", inputs: { width: 768, height: 1024, batch_size: 1 } },
    "8": { class_type: "KSampler", inputs: { model: ["1", 0], positive: ["2", 0], negative: ["3", 0], latent_image: ["7", 0], seed: Math.floor(Math.random() * 2147483647), steps: 30, cfg: 7.0, sampler_name: "dpmpp_2m", scheduler: "karras", denoise: 1.0 } },
    "9": { class_type: "VAEDecode", inputs: { samples: ["8", 0], vae: ["1", 2] } },
    "10": { class_type: "SaveImage", inputs: { images: ["9", 0], filename_prefix: "avatar" } },
  };

  const res = await fetch(`${BASE}/run`, {
    method: "POST",
    headers: { Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ input: { workflow } }),
  });

  if (!res.ok) throw new Error(`Submit failed: ${res.status} ${await res.text()}`);
  return res.json();
}

async function pollJob(jobId) {
  const maxAttempts = 45; // 180 seconds at 4s intervals
  for (let i = 0; i < maxAttempts; i++) {
    await new Promise(r => setTimeout(r, 4000));
    const res = await fetch(`${BASE}/status/${jobId}`, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    });
    const data = await res.json();
    process.stdout.write(`.`);

    if (data.status === "COMPLETED") {
      return data;
    }
    if (data.status === "FAILED") {
      throw new Error(data.error || "Job failed");
    }
  }
  throw new Error("TIMEOUT");
}

async function generateAvatar(char, attempt = 1) {
  process.stdout.write(`  ${char.id}: generating`);
  try {
    const job = await submitJob(char.prompt);
    const result = await pollJob(job.id);

    if (!result.output?.images?.[0]?.data) {
      throw new Error("No image data in output");
    }

    const buf = Buffer.from(result.output.images[0].data, "base64");
    const outPath = join(AVATAR_DIR, `${char.id}.png`);
    writeFileSync(outPath, buf);
    console.log(` ✓ saved (${Math.round(buf.length / 1024)}KB)`);
    return { id: char.id, status: "success", size: buf.length, path: `/avatars/${char.id}.png` };
  } catch (err) {
    console.log(` ✗ ${err.message}`);
    if (attempt < 2) {
      console.log(`  ${char.id}: retrying...`);
      return generateAvatar(char, attempt + 1);
    }
    return { id: char.id, status: "FAILED", error: err.message };
  }
}

async function main() {
  console.log(`\n=== Generating ${characters.length} character avatars ===\n`);
  const results = [];

  for (const char of characters) {
    const result = await generateAvatar(char);
    results.push(result);
  }

  console.log("\n=== RESULTS ===\n");
  console.log("Character      | Status  | Path");
  console.log("---------------|---------|-------------------------");
  for (const r of results) {
    const name = r.id.padEnd(14);
    const status = r.status === "success" ? "✓" : "✗ FAIL";
    const path = r.path || r.error || "";
    console.log(`${name} | ${status.padEnd(7)} | ${path}`);
  }

  const success = results.filter(r => r.status === "success").length;
  console.log(`\n${success}/${characters.length} avatars generated successfully.\n`);
}

main().catch(console.error);
