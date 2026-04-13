import { NextRequest } from "next/server";
import { getCharacter } from "@/lib/characters";
import { buildSystemPrompt } from "@/lib/openrouter/chat";
import type { OpenRouterMessage } from "@/lib/openrouter/chat";
import type { ChatSettings } from "@/lib/data/chat-store";

const PRIMARY_MODEL = "deepseek/deepseek-chat";
const FALLBACK_MODEL = "meta-llama/llama-3.1-8b-instruct:free";

async function callOpenRouter(
  apiKey: string,
  model: string,
  messages: OpenRouterMessage[]
) {
  return fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://luxxa.ai",
      "X-Title": "Luxxa",
    },
    body: JSON.stringify({
      model,
      messages,
      stream: true,
      max_tokens: 1024,
      temperature: 0.85,
    }),
  });
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "OpenRouter API key not configured" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const body = await req.json();
  const { characterId, messages, settings, characterData } = body as {
    characterId: string;
    messages: OpenRouterMessage[];
    settings?: ChatSettings;
    characterData?: import("@/lib/characters").Character;
  };

  // Try official characters first, then accept client-sent custom character data
  const character = getCharacter(characterId) ?? characterData;
  if (!character) {
    return new Response(
      JSON.stringify({ error: "Character not found" }),
      { status: 404, headers: { "Content-Type": "application/json" } }
    );
  }

  const systemPrompt = buildSystemPrompt(character, settings);
  const openRouterMessages: OpenRouterMessage[] = [
    { role: "system", content: systemPrompt },
    ...messages,
  ];

  let response = await callOpenRouter(apiKey, PRIMARY_MODEL, openRouterMessages);

  if (response.status === 429) {
    response = await callOpenRouter(apiKey, FALLBACK_MODEL, openRouterMessages);
  }

  if (!response.ok) {
    return new Response(
      JSON.stringify({ error: response.status === 429 ? "Taking a breather — try again in a moment" : "AI service error" }),
      { status: response.status, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(response.body, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" },
  });
}
