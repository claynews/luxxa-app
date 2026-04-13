import { NextRequest, NextResponse } from "next/server";
import { submitJob, waitForJob } from "@/lib/runpod/client";

interface VideoRequest {
  prompt: string;
  mode: "i2v" | "t2v";
  imageBase64?: string;
  characterId?: string;
  action?: string;
}

const TRIGGER_WORD = "SMOOTHMIXREALISM";

function buildT2VWorkflow(prompt: string): Record<string, unknown> {
  return {
    "1": { class_type: "CheckpointLoaderSimple", inputs: { ckpt_name: "smooth-mix-wan-t2v.safetensors" } },
    "2": { class_type: "CLIPTextEncode", inputs: { text: `${TRIGGER_WORD} ${prompt}`, clip: ["1", 1] } },
    "3": { class_type: "CLIPTextEncode", inputs: { text: "blurry, low quality, distorted, ugly, deformed", clip: ["1", 1] } },
    "7": { class_type: "EmptyLatentImage", inputs: { width: 480, height: 720, batch_size: 1 } },
    "8": {
      class_type: "KSampler", inputs: {
        model: ["1", 0], positive: ["2", 0], negative: ["3", 0], latent_image: ["7", 0],
        seed: Math.floor(Math.random() * 2147483647), steps: 6, cfg: 1, sampler_name: "euler_ancestral", scheduler: "normal", denoise: 1.0,
      },
    },
    "9": { class_type: "VAEDecode", inputs: { samples: ["8", 0], vae: ["1", 2] } },
    "10": { class_type: "SaveImage", inputs: { images: ["9", 0], filename_prefix: "luxxa_video" } },
  };
}

function buildI2VWorkflow(prompt: string): Record<string, unknown> {
  return {
    "1": { class_type: "CheckpointLoaderSimple", inputs: { ckpt_name: "smooth-mix-wan-i2v.safetensors" } },
    "2": { class_type: "CLIPTextEncode", inputs: { text: `${TRIGGER_WORD} ${prompt}`, clip: ["1", 1] } },
    "3": { class_type: "CLIPTextEncode", inputs: { text: "blurry, low quality, distorted, ugly, deformed", clip: ["1", 1] } },
    "5": { class_type: "LoadImage", inputs: { image: "input_frame.png" } },
    "7": { class_type: "EmptyLatentImage", inputs: { width: 480, height: 720, batch_size: 1 } },
    "8": {
      class_type: "KSampler", inputs: {
        model: ["1", 0], positive: ["2", 0], negative: ["3", 0], latent_image: ["7", 0],
        seed: Math.floor(Math.random() * 2147483647), steps: 6, cfg: 1, sampler_name: "euler_ancestral", scheduler: "normal", denoise: 1.0,
      },
    },
    "9": { class_type: "VAEDecode", inputs: { samples: ["8", 0], vae: ["1", 2] } },
    "10": { class_type: "SaveImage", inputs: { images: ["9", 0], filename_prefix: "luxxa_video" } },
  };
}

function extractVideoUrl(output: unknown): string | null {
  if (!output || typeof output !== "object") return null;
  const obj = output as Record<string, unknown>;

  // Check for video_url
  if (typeof obj.video_url === "string") return obj.video_url;

  // Check images array (ComfyUI returns frames/video as images)
  if (Array.isArray(obj.images) && obj.images.length > 0) {
    const first = obj.images[0];
    if (typeof first === "object" && first !== null) {
      const img = first as Record<string, unknown>;
      if (typeof img.data === "string") return `data:video/mp4;base64,${img.data}`;
      if (typeof img.image === "string") return `data:image/png;base64,${img.image}`;
    }
    if (typeof first === "string") {
      if (first.startsWith("http") || first.startsWith("data:")) return first;
      return `data:video/mp4;base64,${first}`;
    }
  }

  if (typeof obj.message === "string" && obj.message.startsWith("http")) return obj.message;
  return null;
}

export async function POST(req: NextRequest) {
  const endpointId = process.env.RUNPOD_VIDEO_ENDPOINT_ID;
  if (!endpointId || !process.env.RUNPOD_API_KEY) {
    return NextResponse.json({ success: false, error: "Video generation not configured" }, { status: 500 });
  }

  let body: VideoRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  const workflow = body.mode === "i2v" ? buildI2VWorkflow(body.prompt) : buildT2VWorkflow(body.prompt);
  const payload: Record<string, unknown> = { workflow };

  // For I2V, send the source image
  if (body.mode === "i2v" && body.imageBase64) {
    payload.images = [{ name: "input_frame.png", image: body.imageBase64 }];
  }

  // eslint-disable-next-line no-console
  console.log(`[VideoGen] ${body.mode.toUpperCase()} | Prompt: ${body.prompt.slice(0, 100)}...`);

  try {
    const job = await submitJob(endpointId, payload);
    // eslint-disable-next-line no-console
    console.log(`[VideoGen] Job ${job.id} submitted`);

    if (!job.id) {
      return NextResponse.json({ success: false, error: "Failed to submit video job" }, { status: 500 });
    }

    const result = await waitForJob(endpointId, job.id, 180000);
    const videoUrl = extractVideoUrl(result.output);

    if (!videoUrl) {
      // eslint-disable-next-line no-console
      console.log("[VideoGen] No video in output:", JSON.stringify(result.output)?.slice(0, 300));
      return NextResponse.json({
        success: false, error: "Video generation completed but no video returned.",
        debug: { outputKeys: result.output ? Object.keys(result.output) : [] },
      }, { status: 500 });
    }

    // eslint-disable-next-line no-console
    console.log(`[VideoGen] ✓ Video returned (${Math.round(videoUrl.length / 1024)}KB)`);
    return NextResponse.json({ success: true, videoUrl });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    // eslint-disable-next-line no-console
    console.error("[VideoGen] Error:", msg);

    if (msg === "TIMEOUT") {
      return NextResponse.json({ success: false, error: "Video generation timed out — GPU may be warming up." }, { status: 504 });
    }
    return NextResponse.json({ success: false, error: "Video generation failed — try again." }, { status: 500 });
  }
}
