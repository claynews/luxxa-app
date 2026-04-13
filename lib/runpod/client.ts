const RUNPOD_BASE = "https://api.runpod.ai/v2";

function getApiKey(): string {
  const key = process.env.RUNPOD_API_KEY;
  if (!key) throw new Error("RUNPOD_API_KEY is not configured");
  return key;
}

function authHeaders(): Record<string, string> {
  return {
    Authorization: `Bearer ${getApiKey()}`,
    "Content-Type": "application/json",
  };
}

export interface RunPodJobResponse {
  id: string;
  status: string;
  output?: Record<string, unknown>;
  error?: string;
}

export async function submitJob(
  endpointId: string,
  input: Record<string, unknown>
): Promise<RunPodJobResponse> {
  const url = `${RUNPOD_BASE}/${endpointId}/run`;

  const res = await fetch(url, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ input }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`RunPod submit failed (${res.status}): ${text}`);
  }

  return res.json();
}

export async function checkJobStatus(
  endpointId: string,
  jobId: string
): Promise<RunPodJobResponse> {
  const url = `${RUNPOD_BASE}/${endpointId}/status/${jobId}`;

  const res = await fetch(url, {
    method: "GET",
    headers: authHeaders(),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`RunPod status check failed (${res.status}): ${text}`);
  }

  return res.json();
}

export async function waitForJob(
  endpointId: string,
  jobId: string,
  maxWaitMs: number = 180000
): Promise<RunPodJobResponse> {
  const pollIntervalMs = 4000;
  const startTime = Date.now();
  let pollCount = 0;

  while (Date.now() - startTime < maxWaitMs) {
    pollCount++;
    const result = await checkJobStatus(endpointId, jobId);

    // eslint-disable-next-line no-console
    console.log(`[RunPod] Poll #${pollCount} - Status: ${result.status}`);

    if (result.status === "COMPLETED") {
      if (!result.output) {
        // eslint-disable-next-line no-console
        console.warn("[RunPod] WARNING: Job completed but output is empty");
        throw new Error(
          "Generation completed but returned no output. The GPU worker may have encountered an issue."
        );
      }
      return result;
    }

    if (result.status === "FAILED") {
      // eslint-disable-next-line no-console
      console.error("[RunPod] Job FAILED:", JSON.stringify(result));
      throw new Error(
        result.error ?? "Image generation failed on the GPU worker"
      );
    }

    await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));
  }

  throw new Error("TIMEOUT");
}
