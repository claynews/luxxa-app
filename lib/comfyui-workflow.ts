import type { Character } from "./characters";
import type { Pose } from "./poses";
import type { Setting } from "./settings";
import type { Outfit } from "./outfits";

const DEFAULT_NEGATIVE =
  "ugly, blurry, deformed, bad anatomy, extra fingers, extra limbs, fused fingers, mutated hands, poorly drawn face, cartoon, anime, CGI, plastic skin, bad hands, distorted body, watermark, text, censored, missing nipples, deformed breasts, mannequin, barbie doll anatomy";

const NSFW_NEGATIVE_APPEND =
  "censored, mosaic, blur over genitals, black bar, covered genitals, unrealistic genitalia, plastic body, mannequin, barbie doll anatomy, missing genitals";

const NSFW_POSITIVE_PREPEND =
  "anatomically correct, realistic skin texture, natural body proportions";

const NSFW_KEYWORDS = [
  "naked", "nude", "topless", "exposed", "nipple", "breast", "genital",
  "sex", "missionary", "doggy", "cowgirl", "blowjob", "oral", "anal",
  "spread", "penetration", "fingering", "masturbat", "orgasm", "cum",
  "lingerie", "sheer", "see-through", "bare",
];

function isNsfw(text: string): boolean {
  const lower = text.toLowerCase();
  return NSFW_KEYWORDS.some((kw) => lower.includes(kw));
}

function countWords(s: string): number {
  return s.split(/\s+/).filter(Boolean).length;
}

export interface WorkflowOptions {
  character: Character;
  pose?: Pose;
  setting?: Setting;
  outfit?: Outfit;
  prompt?: string;
  negativePrompt?: string;
  width?: number;
  height?: number;
  steps?: number;
  cfgScale?: number;
  seed?: number;
  controlnetStrength?: number;
}

export type ComfyUIWorkflow = Record<string, ComfyUINode>;

interface ComfyUINode {
  class_type: string;
  inputs: Record<string, unknown>;
}

/**
 * Builds the positive prompt. Front-loads pose and NSFW descriptors
 * to survive the 77-token CLIP truncation.
 * Target: under 60 words.
 */
function buildPositivePrompt(options: WorkflowOptions): string {
  const parts: string[] = [];

  // 1. Pose first (highest priority — gets truncated last)
  if (options.pose) parts.push(options.pose.description);

  // 2. Outfit/NSFW descriptors
  if (options.outfit) parts.push(options.outfit.promptFragment);

  // Check NSFW early to front-load realism tags
  const earlyText = parts.join(" ") + " " + (options.character?.promptBase ?? "") + " " + (options.prompt ?? "");
  if (isNsfw(earlyText)) {
    parts.push(NSFW_POSITIVE_PREPEND);
  }

  // 3. Character description
  parts.push(options.character.promptBase);

  // 4. Setting
  if (options.setting) parts.push(options.setting.promptFragment);

  // 5. User custom prompt
  if (options.prompt?.trim()) parts.push(options.prompt.trim());

  // 6. Quality tags (trimmed first if over limit)
  parts.push("photorealistic, sharp focus");

  let prompt = parts.join(", ");

  // Cap at 60 words — trim from end
  if (countWords(prompt) > 60) {
    const words = prompt.split(/\s+/).filter(Boolean);
    prompt = words.slice(0, 60).join(" ");
  }

  return prompt;
}

function buildNegativePrompt(positivePrompt: string, userNeg?: string): string {
  let neg = userNeg ?? DEFAULT_NEGATIVE;
  if (isNsfw(positivePrompt) && !neg.includes("censored, mosaic")) {
    neg += ", " + NSFW_NEGATIVE_APPEND;
  }
  return neg;
}

/**
 * Builds a ComfyUI API-format workflow WITH ControlNet pose control.
 * Matches the exact node graph tested in ComfyUI.
 */
export function buildImageWorkflow(options: WorkflowOptions): ComfyUIWorkflow {
  const {
    pose,
    width = 768,
    height = 1024,
    steps = 30,
    cfgScale = 7.0,
    seed = -1,
    controlnetStrength = 0.75,
  } = options;

  const positivePrompt = buildPositivePrompt(options);
  const negativePrompt = buildNegativePrompt(positivePrompt, options.negativePrompt);
  const actualSeed = seed === -1 ? Math.floor(Math.random() * 2147483647) : seed;

  return {
    // Node 1: Load checkpoint
    "1": {
      class_type: "CheckpointLoaderSimple",
      inputs: {
        ckpt_name: "epicrealism-xl.safetensors",
      },
    },
    // Node 2: Positive prompt
    "2": {
      class_type: "CLIPTextEncode",
      inputs: {
        text: positivePrompt,
        clip: ["1", 1],
      },
    },
    // Node 3: Negative prompt
    "3": {
      class_type: "CLIPTextEncode",
      inputs: {
        text: negativePrompt,
        clip: ["1", 1],
      },
    },
    // Node 4: Load ControlNet model
    "4": {
      class_type: "ControlNetLoader",
      inputs: {
        control_net_name: "openpose-sdxl.bin",
      },
    },
    // Node 5: Load pose skeleton image
    "5": {
      class_type: "LoadImage",
      inputs: {
        image: pose?.skeletonFile ?? "standing.png",
      },
    },
    // Node 6: Apply ControlNet (positive conditioning only)
    "6": {
      class_type: "ControlNetApply",
      inputs: {
        conditioning: ["2", 0],
        control_net: ["4", 0],
        image: ["5", 0],
        strength: controlnetStrength,
      },
    },
    // Node 7: Empty latent image
    "7": {
      class_type: "EmptyLatentImage",
      inputs: {
        width,
        height,
        batch_size: 1,
      },
    },
    // Node 8: KSampler
    "8": {
      class_type: "KSampler",
      inputs: {
        model: ["1", 0],
        positive: ["6", 0],
        negative: ["3", 0],
        latent_image: ["7", 0],
        seed: actualSeed,
        control_after_generate: "randomize",
        steps,
        cfg: cfgScale,
        sampler_name: "dpmpp_2m",
        scheduler: "karras",
        denoise: 1.0,
      },
    },
    // Node 9: VAE Decode
    "9": {
      class_type: "VAEDecode",
      inputs: {
        samples: ["8", 0],
        vae: ["1", 2],
      },
    },
    // Node 10: Save Image
    "10": {
      class_type: "SaveImage",
      inputs: {
        images: ["9", 0],
        filename_prefix: "Luxxa",
      },
    },
  };
}

/**
 * Builds a simpler workflow WITHOUT ControlNet.
 * Used when no pose is selected — CLIP outputs go directly to KSampler.
 */
export function buildSimpleWorkflow(options: Omit<WorkflowOptions, "pose">): ComfyUIWorkflow {
  const {
    width = 768,
    height = 1024,
    steps = 30,
    cfgScale = 7.0,
    seed = -1,
  } = options;

  const positivePrompt = buildPositivePrompt(options);
  const negativePrompt = buildNegativePrompt(positivePrompt, options.negativePrompt);
  const actualSeed = seed === -1 ? Math.floor(Math.random() * 2147483647) : seed;

  return {
    "1": {
      class_type: "CheckpointLoaderSimple",
      inputs: { ckpt_name: "epicrealism-xl.safetensors" },
    },
    "2": {
      class_type: "CLIPTextEncode",
      inputs: { text: positivePrompt, clip: ["1", 1] },
    },
    "3": {
      class_type: "CLIPTextEncode",
      inputs: { text: negativePrompt, clip: ["1", 1] },
    },
    "7": {
      class_type: "EmptyLatentImage",
      inputs: { width, height, batch_size: 1 },
    },
    "8": {
      class_type: "KSampler",
      inputs: {
        model: ["1", 0],
        positive: ["2", 0],
        negative: ["3", 0],
        latent_image: ["7", 0],
        seed: actualSeed,
        control_after_generate: "randomize",
        steps,
        cfg: cfgScale,
        sampler_name: "dpmpp_2m",
        scheduler: "karras",
        denoise: 1.0,
      },
    },
    "9": {
      class_type: "VAEDecode",
      inputs: { samples: ["8", 0], vae: ["1", 2] },
    },
    "10": {
      class_type: "SaveImage",
      inputs: { images: ["9", 0], filename_prefix: "Luxxa" },
    },
  };
}
