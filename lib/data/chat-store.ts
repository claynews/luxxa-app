/**
 * Chat persistence layer using localStorage.
 * Stores conversation history, settings, and active chat list per character.
 */

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  imageUrl?: string;
  isGreeting?: boolean;
}

export interface ChatSettings {
  lustLevel: number; // 1-5
  responseLength: "short" | "balanced" | "long";
  soundEnabled: boolean;
}

export interface ChatConversation {
  characterId: string;
  messages: ChatMessage[];
  settings: ChatSettings;
  lastMessageAt: number;
  hasReceivedGreeting: boolean;
}

const STORAGE_KEY = "luxxa-chats";

const DEFAULT_SETTINGS: ChatSettings = {
  lustLevel: 3,
  responseLength: "balanced",
  soundEnabled: true,
};

function loadAll(): Record<string, ChatConversation> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAll(data: Record<string, ChatConversation>): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // localStorage full — trim oldest conversations
    const keys = Object.keys(data);
    if (keys.length > 5) {
      const sorted = keys.sort((a, b) => (data[a].lastMessageAt || 0) - (data[b].lastMessageAt || 0));
      for (let i = 0; i < 3; i++) delete data[sorted[i]];
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* give up */ }
    }
  }
}

export function getConversation(characterId: string): ChatConversation {
  const all = loadAll();
  return all[characterId] ?? {
    characterId,
    messages: [],
    settings: { ...DEFAULT_SETTINGS },
    lastMessageAt: 0,
    hasReceivedGreeting: false,
  };
}

export function saveConversation(conv: ChatConversation): void {
  const all = loadAll();
  all[conv.characterId] = conv;
  saveAll(all);
}

export function addMessage(characterId: string, msg: ChatMessage): ChatConversation {
  const conv = getConversation(characterId);
  conv.messages.push(msg);
  conv.lastMessageAt = msg.timestamp;
  saveConversation(conv);
  return conv;
}

export function updateSettings(characterId: string, settings: Partial<ChatSettings>): void {
  const conv = getConversation(characterId);
  conv.settings = { ...conv.settings, ...settings };
  saveConversation(conv);
}

export function markGreetingSent(characterId: string): void {
  const conv = getConversation(characterId);
  conv.hasReceivedGreeting = true;
  saveConversation(conv);
}

export function clearConversation(characterId: string): void {
  const conv = getConversation(characterId);
  conv.messages = [];
  conv.hasReceivedGreeting = false;
  conv.lastMessageAt = 0;
  saveConversation(conv);
}

export function deleteConversation(characterId: string): void {
  const all = loadAll();
  delete all[characterId];
  saveAll(all);
}

/**
 * Get list of characters with active conversations, sorted by most recent.
 */
export function getActiveChatIds(): { characterId: string; lastMessageAt: number; lastMessage: string }[] {
  const all = loadAll();
  return Object.values(all)
    .filter((c) => c.messages.length > 0)
    .sort((a, b) => b.lastMessageAt - a.lastMessageAt)
    .map((c) => ({
      characterId: c.characterId,
      lastMessageAt: c.lastMessageAt,
      lastMessage: c.messages[c.messages.length - 1]?.content?.slice(0, 50) ?? "",
    }));
}
