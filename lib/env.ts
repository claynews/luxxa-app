function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const env = {
  NEXT_PUBLIC_SUPABASE_URL: requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: requireEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  NEXTAUTH_SECRET: requireEnv("NEXTAUTH_SECRET"),
  NEXTAUTH_URL: requireEnv("NEXTAUTH_URL"),
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID ?? "",
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET ?? "",
  DISCORD_CLIENT_ID: process.env.DISCORD_CLIENT_ID ?? "",
  DISCORD_CLIENT_SECRET: process.env.DISCORD_CLIENT_SECRET ?? "",
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY ?? "",
  RUNPOD_API_KEY: process.env.RUNPOD_API_KEY ?? "",
  RUNPOD_IMAGE_ENDPOINT_ID: process.env.RUNPOD_IMAGE_ENDPOINT_ID ?? "",
  RUNPOD_VIDEO_ENDPOINT_ID: process.env.RUNPOD_VIDEO_ENDPOINT_ID ?? "",
  COMFYUI_ENDPOINT_ID: process.env.COMFYUI_ENDPOINT_ID ?? "",
} as const;
