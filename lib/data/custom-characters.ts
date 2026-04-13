/**
 * Custom character storage using localStorage.
 * Created characters use the same Character interface from lib/characters.ts.
 */

import type { Character } from "@/lib/characters";
import { characters as officialCharacters } from "@/lib/characters";

const STORAGE_KEY = "luxxa-custom-characters";

export function loadCustomCharacters(): Character[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomCharacters(chars: Character[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chars));
  } catch { /* full */ }
}

export function addCustomCharacter(char: Character): void {
  const all = loadCustomCharacters();
  all.push(char);
  saveCustomCharacters(all);
}

export function deleteCustomCharacter(id: string): void {
  const all = loadCustomCharacters().filter((c) => c.id !== id);
  saveCustomCharacters(all);
}

export function getCustomCharacter(id: string): Character | undefined {
  return loadCustomCharacters().find((c) => c.id === id);
}

/**
 * Get ALL characters — official + custom (public ones or all if includePrivate).
 */
export function getAllCharacters(includePrivate = true): Character[] {
  const custom = loadCustomCharacters();
  const publicCustom = includePrivate ? custom : custom.filter((c) => c.tags.includes("public"));
  return [...officialCharacters, ...publicCustom];
}

/**
 * Build a prompt-ready description from wizard selections.
 */
export function buildPromptBase(opts: {
  age: number;
  ethnicity: string;
  gender: string;
  hairColor: string;
  hairStyle: string;
  eyeColor: string;
  bodyType: string;
  skinTone: string;
  height: string;
}): string {
  return `${opts.age} year old ${opts.ethnicity} ${opts.gender}, ${opts.hairStyle} ${opts.hairColor} hair, ${opts.eyeColor} eyes, ${opts.bodyType} ${opts.height} body, ${opts.skinTone} skin`;
}

/**
 * Generate a portrait prompt for avatar creation.
 */
export function buildAvatarPrompt(opts: {
  age: number;
  ethnicity: string;
  gender: string;
  hairColor: string;
  hairStyle: string;
  eyeColor: string;
  bodyType: string;
  skinTone: string;
  traits: string[];
}): string {
  const traitText = opts.traits.length > 0 ? `, ${opts.traits.slice(0, 2).join(", ")} expression` : "";
  return `professional portrait photograph of a beautiful ${opts.age}-year-old ${opts.ethnicity} woman, ${opts.hairStyle} ${opts.hairColor} hair, ${opts.eyeColor} eyes, ${opts.bodyType} body, ${opts.skinTone} skin${traitText}, wearing sexy black lace lingerie, standing pose, full body shot from head to mid-thigh, soft studio lighting, shallow depth of field, warm skin tones, photorealistic, 8k, masterpiece`;
}
