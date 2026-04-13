# Deploy ComfyUI Serverless Endpoint on RunPod

## Overview

This guide sets up a ComfyUI serverless endpoint on RunPod that the Luxxa site hits for image generation with ControlNet pose control.

## Prerequisites

- RunPod account with credits (~$5 minimum)
- The pose skeleton PNG files generated from ComfyUI pod

---

## Step 1: Create a Network Volume

1. Go to **RunPod** > **Storage** > **Network Volumes**
2. Click **+ New Network Volume**
3. Settings:
   - Name: `luxxa-comfyui-models`
   - Region: **US-TX** (or closest to your users)
   - Size: **30 GB** (enough for SDXL checkpoint + ControlNet + VAE + skeletons)
4. Click **Create**

## Step 2: Upload Models to the Volume

Start a temporary GPU pod with the volume attached to upload files:

1. Go to **Pods** > **+ Deploy**
2. Select any cheap GPU (RTX 3090 is fine for uploading)
3. Under **Volume**, select `luxxa-comfyui-models`
4. Mount path: `/workspace`
5. Use the RunPod web terminal or SSH to upload:

```bash
# Create ComfyUI model directories
mkdir -p /workspace/ComfyUI/models/checkpoints
mkdir -p /workspace/ComfyUI/models/controlnet
mkdir -p /workspace/ComfyUI/models/vae
mkdir -p /workspace/ComfyUI/input

# Upload models (use RunPod file manager or wget)
# Checkpoint: epicrealism-xl.safetensors → /workspace/ComfyUI/models/checkpoints/
# ControlNet: openpose-sdxl.bin → /workspace/ComfyUI/models/controlnet/
# VAE: sdxl-vae-fp16-fix.safetensors → /workspace/ComfyUI/models/vae/

# Upload pose skeleton images
# standing.png, selfie.png, lying.png, etc. → /workspace/ComfyUI/input/
```

### Required Models

| Model | Path | Source |
|-------|------|--------|
| epiCRealism XL | `/workspace/ComfyUI/models/checkpoints/epicrealism-xl.safetensors` | CivitAI |
| OpenPose SDXL | `/workspace/ComfyUI/models/controlnet/openpose-sdxl.bin` | HuggingFace: `thibaud/controlnet-openpose-sdxl-1.0` |
| SDXL VAE Fix | `/workspace/ComfyUI/models/vae/sdxl-vae-fp16-fix.safetensors` | HuggingFace: `madebyollin/sdxl-vae-fp16-fix` |

### Pose Skeleton Images

Upload all 20 pose skeleton PNGs to `/workspace/ComfyUI/input/`:

standing.png, selfie.png, lying.png, kneeling.png, all-fours.png, bent-over.png, spread-legs.png, cowgirl.png, missionary.png, doggy-style.png, blowjob.png, reverse-cowgirl.png, prone.png, standing-doggy.png, mating-press.png, pov-selfie.png, showering.png, fingering.png, lesbian-kiss.png, cum-on-body.png

6. **Stop the temporary pod** once uploads are complete

## Step 3: Create the Serverless Template

1. Go to **Serverless** > **My Templates** > **+ New Template**
2. Settings:
   - **Name:** `luxxa-comfyui`
   - **Container Image:** `timpietruskyblibla/runpod-worker-comfy:latest`
   - **Container Disk:** `20 GB`
   - **Volume:** Select `luxxa-comfyui-models`
   - **Volume Mount Path:** `/workspace`
3. **Environment Variables:**
   ```
   COMFY_OUTPUT_PATH=/workspace/ComfyUI/output
   ```
4. Click **Save Template**

## Step 4: Create the Serverless Endpoint

1. Go to **Serverless** > **+ New Endpoint**
2. Settings:
   - **Template:** Select `luxxa-comfyui`
   - **GPU:** RTX 4090 (24GB VRAM — required for SDXL + ControlNet)
   - **Min Workers:** `0` (scale to zero when idle)
   - **Max Workers:** `2`
   - **Idle Timeout:** `60 seconds`
   - **Execution Timeout:** `300 seconds`
   - **Flash Boot:** `ON`
3. Click **Create Endpoint**
4. **Copy the Endpoint ID** (looks like `abc123def456`)

## Step 5: Connect to Luxxa

1. Open `luxxa-app/.env.local`
2. Set the endpoint ID:
   ```
   COMFYUI_ENDPOINT_ID=<paste your endpoint ID here>
   ```
3. Restart the dev server (`npm run dev`)
4. The generate page will now use the ComfyUI pipeline instead of the raw handler

## Step 6: Test

```bash
curl -X POST https://api.runpod.ai/v2/<ENDPOINT_ID>/runsync \
  -H "Authorization: Bearer <YOUR_RUNPOD_API_KEY>" \
  -H "Content-Type: application/json" \
  -d '{
    "input": {
      "workflow": {
        "1": {
          "class_type": "CheckpointLoaderSimple",
          "inputs": { "ckpt_name": "epicrealism-xl.safetensors" }
        },
        "2": {
          "class_type": "CLIPTextEncode",
          "inputs": { "text": "standing woman, photorealistic", "clip": ["1", 1] }
        },
        "3": {
          "class_type": "CLIPTextEncode",
          "inputs": { "text": "ugly, blurry, deformed", "clip": ["1", 1] }
        },
        "7": {
          "class_type": "EmptyLatentImage",
          "inputs": { "width": 768, "height": 1152, "batch_size": 1 }
        },
        "8": {
          "class_type": "KSampler",
          "inputs": {
            "model": ["1", 0], "positive": ["2", 0], "negative": ["3", 0],
            "latent_image": ["7", 0], "seed": 12345, "steps": 30, "cfg": 7.5,
            "sampler_name": "dpmpp_2m", "scheduler": "karras", "denoise": 1.0
          }
        },
        "9": {
          "class_type": "VAEDecode",
          "inputs": { "samples": ["8", 0], "vae": ["1", 2] }
        },
        "10": {
          "class_type": "SaveImage",
          "inputs": { "images": ["9", 0], "filename_prefix": "test" }
        }
      }
    }
  }'
```

## Costs

- RTX 4090: ~$0.39/hr
- Per image (30 steps): ~$0.01-0.03
- Scale to zero when idle: $0.00

## Troubleshooting

### Cold Start Takes Too Long
First request after idle may take 30-60 seconds for the GPU to warm up. Subsequent requests take 10-20 seconds. Set Flash Boot ON to reduce this.

### Model Not Found
Check that model files are in the correct paths on the network volume. The ComfyUI worker looks in `/workspace/ComfyUI/models/`.

### Skeleton Image Not Found
Skeleton PNGs must be in `/workspace/ComfyUI/input/`. Check filenames match exactly (case-sensitive).

### Out of VRAM
SDXL + ControlNet needs ~12GB VRAM. Use RTX 4090 (24GB) or A5000 (24GB). RTX 3090 (24GB) also works.
