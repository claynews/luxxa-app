import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";
import { submitJob, waitForJob } from "@/lib/runpod/client";
import { getCharacter } from "@/lib/characters";
import { getPose } from "@/lib/poses";
import { getSetting } from "@/lib/settings";
import { getOutfit } from "@/lib/outfits";
import { buildImageWorkflow, buildSimpleWorkflow } from "@/lib/comfyui-workflow";

interface GenerateRequest {
  characterId?: string;
  poseId?: string;
  settingId?: string;
  outfitId?: string;
  prompt?: string;
  negativePrompt?: string;
  width?: number;
  height?: number;
  steps?: number;
  cfgScale?: number;
  seed?: number;
  controlnetStrength?: number;
}

const DEFAULT_NEGATIVE =
  "ugly, blurry, deformed, bad anatomy, extra fingers, extra limbs, fused fingers, mutated hands, poorly drawn face, cartoon, anime, CGI, plastic skin, bad hands, distorted body, watermark, text, censored, mosaic, blur over genitals, black bar, covered genitals, unrealistic genitalia, plastic body, mannequin, barbie doll anatomy, smooth featureless skin";

const MAX_WORDS = 55;

function countWords(s: string): number {
  return s.split(/\s+/).filter(Boolean).length;
}

async function readPoseImageBase64(filename: string): Promise<string | null> {
  try {
    const filePath = join(process.cwd(), "public", "poses", filename);
    const buffer = await readFile(filePath);
    return buffer.toString("base64");
  } catch {
    return null;
  }
}

function extractImageUrl(output: unknown): string | null {
  if (!output) return null;

  if (typeof output === "object" && output !== null) {
    const obj = output as Record<string, unknown>;

    // Raw handler: { image_url: "data:image/png;base64,..." }
    if (typeof obj.image_url === "string") return obj.image_url;

    // ComfyUI worker: { images: [{ data: "base64", filename, type }] }
    if (Array.isArray(obj.images) && obj.images.length > 0) {
      const first = obj.images[0];
      if (typeof first === "object" && first !== null) {
        const imgObj = first as Record<string, unknown>;
        if (typeof imgObj.data === "string") {
          return `data:image/png;base64,${imgObj.data}`;
        }
        if (typeof imgObj.image === "string") {
          const img = imgObj.image;
          if (img.startsWith("http") || img.startsWith("data:")) return img;
          return `data:image/png;base64,${img}`;
        }
      }
      if (typeof first === "string") {
        if (first.startsWith("http") || first.startsWith("data:")) return first;
        return `data:image/png;base64,${first}`;
      }
    }

    if (typeof obj.image === "string") {
      const img = obj.image;
      if (img.startsWith("http") || img.startsWith("data:")) return img;
      return `data:image/png;base64,${img}`;
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  const comfyuiEndpoint = process.env.COMFYUI_ENDPOINT_ID;
  const rawEndpoint = process.env.RUNPOD_IMAGE_ENDPOINT_ID;
  const endpointId = comfyuiEndpoint || rawEndpoint;

  if (!endpointId || !process.env.RUNPOD_API_KEY) {
    return NextResponse.json(
      { success: false, error: "Generation not configured" },
      { status: 500 }
    );
  }

  let body: GenerateRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request" },
      { status: 400 }
    );
  }

  const character = body.characterId ? getCharacter(body.characterId) : undefined;
  const pose = body.poseId ? getPose(body.poseId) : undefined;
  const setting = body.settingId ? getSetting(body.settingId) : undefined;
  const outfit = body.outfitId ? getOutfit(body.outfitId) : undefined;

  if (!character) {
    return NextResponse.json(
      { success: false, error: "Character is required" },
      { status: 400 }
    );
  }

  const useComfyUI = !!comfyuiEndpoint;
  let runpodInput: Record<string, unknown>;
  const mode = useComfyUI ? "ComfyUI" : "Raw";

  if (useComfyUI) {
    const opts = {
      character,
      pose,
      setting,
      outfit,
      prompt: body.prompt,
      negativePrompt: body.negativePrompt ?? DEFAULT_NEGATIVE,
      width: body.width ?? 768,
      height: body.height ?? 1024,
      steps: body.steps ?? 30,
      cfgScale: body.cfgScale ?? 7.0,
      seed: body.seed ?? -1,
      controlnetStrength: body.controlnetStrength ?? 0.75,
    };

    const workflow = pose
      ? buildImageWorkflow(opts)
      : buildSimpleWorkflow(opts);

    const payload: Record<string, unknown> = { workflow };

    // Send pose skeleton image as base64 for ControlNet
    if (pose) {
      const poseB64 = await readPoseImageBase64(pose.skeletonFile);
      if (poseB64) {
        payload.images = [{ name: pose.skeletonFile, image: poseB64 }];
        // eslint-disable-next-line no-console
        console.log(`[Generate] Pose: ${pose.skeletonFile} (${Math.round(poseB64.length / 1024)}KB)`);
      }
    }

    runpodInput = payload;

    // eslint-disable-next-line no-console
    console.log(`[Generate] ComfyUI | ${character.name} | Pose: ${pose?.name ?? "none"} | Setting: ${setting?.name ?? "none"} | Outfit: ${outfit?.name ?? "none"} | ${opts.width}x${opts.height}`);
  } else {
    // Raw handler fallback
    const parts: string[] = [];
    if (pose) parts.push(pose.description);
    if (outfit) parts.push(outfit.promptFragment);
    parts.push(character.promptBase);
    if (setting) parts.push(setting.promptFragment);
    if (body.prompt?.trim()) parts.push(body.prompt.trim());
    parts.push("photorealistic, sharp focus");

    let prompt = parts.join(", ");
    if (countWords(prompt) > MAX_WORDS) {
      prompt = prompt.split(/\s+/).filter(Boolean).slice(0, MAX_WORDS).join(" ");
    }

    runpodInput = {
      prompt,
      negative_prompt: body.negativePrompt ?? DEFAULT_NEGATIVE,
      width: body.width ?? 768,
      height: body.height ?? 1024,
      num_inference_steps: body.steps ?? 30,
      guidance_scale: body.cfgScale ?? 7.0,
      seed: body.seed ?? -1,
    };

    // eslint-disable-next-line no-console
    console.log(`[Generate] Raw | Prompt: ${prompt.slice(0, 120)}...`);
  }

  try {
    const job = await submitJob(endpointId, runpodInput);
    // eslint-disable-next-line no-console
    console.log(`[Generate] Job ${job.id} submitted (${mode})`);

    if (!job.id) {
      return NextResponse.json(
        { success: false, error: "Failed to submit job" },
        { status: 500 }
      );
    }

    const result = await waitForJob(endpointId, job.id, 180000);

    const imageUrl = extractImageUrl(result.output);
    const seed = result.output && typeof result.output.seed === "number"
      ? result.output.seed
      : null;

    if (!imageUrl) {
      // eslint-disable-next-line no-console
      console.log("[Generate] No image in output:", JSON.stringify(result.output)?.slice(0, 500));
      return NextResponse.json(
        { success: false, error: "Generation completed but no image returned." },
        { status: 500 }
      );
    }

    // eslint-disable-next-line no-console
    console.log(`[Generate] ✓ Image returned (${Math.round((imageUrl.length) / 1024)}KB)`);

    return NextResponse.json({ success: true, imageUrl, seed, mode });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    // eslint-disable-next-line no-console
    console.error("[Generate] Error:", msg);

    if (msg === "TIMEOUT") {
      return NextResponse.json(
        { success: false, error: "GPU warming up — try again in a moment." },
        { status: 504 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Generation failed — please try again." },
      { status: 500 }
    );
  }
}
