"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Camera,
  Mic,
  Send,
  Settings,
} from "lucide-react";
import { getCharacter as getOfficialCharacter } from "@/lib/characters";
import { getCustomCharacter } from "@/lib/data/custom-characters";
import {
  getConversation,
  saveConversation,
  addMessage,
  updateSettings,
  markGreetingSent,
  clearConversation,
  deleteConversation,
} from "@/lib/data/chat-store";
import type { ChatMessage, ChatSettings } from "@/lib/data/chat-store";
import { characterGreetings } from "@/lib/data/character-greetings";
import { useWallet } from "@/lib/hooks/useWallet";
import { incrementDailyMessageCount, getDailyMessageCount } from "@/lib/data/wallet";
import { useAuth } from "@/lib/auth/AuthContext";
import DailyLimitModal from "@/components/modals/DailyLimitModal";
import NotEnoughCoinsModal from "@/components/modals/NotEnoughCoinsModal";
import ChatSettingsPanel from "@/components/chat/ChatSettingsPanel";

const PHOTO_FOLLOWUPS = [
  "Like what you see? \ud83d\ude0f",
  "Just for you \u2764\ufe0f",
  "Hope you like it \ud83e\udd70",
];

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function playNotificationSound() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 440;
    gain.gain.value = 0.15;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc.stop(ctx.currentTime + 0.3);
  } catch {
    // Audio not available
  }
}

export default function ChatPage() {
  const params = useParams();
  const router = useRouter();
  const characterId = params.characterId as string;
  const character = getOfficialCharacter(characterId) ?? getCustomCharacter(characterId);

  const wallet = useWallet();
  const { user: authUser } = useAuth();
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [showCoinModal, setShowCoinModal] = useState(false);
  const msgCountRef = useRef(0);
  const nudgeShownRef = useRef(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<ChatSettings>({
    lustLevel: 3,
    responseLength: "balanced",
    soundEnabled: true,
  });
  const [photoMode, setPhotoMode] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasInitRef = useRef(false);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // Load conversation on mount
  useEffect(() => {
    if (!character || hasInitRef.current) return;
    hasInitRef.current = true;

    const conv = getConversation(characterId);
    setMessages(conv.messages);
    setSettings(conv.settings);

    if (!conv.hasReceivedGreeting) {
      // Use official greeting, or generate one for custom characters
      const greeting = characterGreetings[characterId]
        ?? `Hey there 😊 I'm ${character.name}. ${character.personality}. Want to chat?`;
      if (greeting) {
        const greetingMsg: ChatMessage = {
          id: generateId(),
          role: "assistant",
          content: greeting,
          timestamp: Date.now(),
          isGreeting: true,
        };
        const updated = addMessage(characterId, greetingMsg);
        markGreetingSent(characterId);
        setMessages(updated.messages);
      }
    }
  }, [character, characterId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const handleSend = useCallback(
    async (text?: string) => {
      const content = (text ?? input).trim();
      if (!content || !character) return;

      // Daily message limit for free users
      if (getDailyMessageCount() >= 20 && !wallet.isPremium) { setShowLimitModal(true); return; }

      setInput("");
      setPhotoMode(false);

      const userMsg: ChatMessage = {
        id: generateId(),
        role: "user",
        content,
        timestamp: Date.now(),
      };

      const conv = addMessage(characterId, userMsg);
      setMessages(conv.messages);

      setIsTyping(true);

      try {
        const res = await fetch("/api/chat/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            characterId,
            messages: conv.messages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
            settings,
            // Send full character data for custom characters (server can't access localStorage)
            characterData: characterId.startsWith("custom-") ? character : undefined,
          }),
        });

        if (!res.ok || !res.body) {
          throw new Error("Chat request failed");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";
        const assistantId = generateId();

        // eslint-disable-next-line no-constant-condition
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") continue;
              try {
                const parsed = JSON.parse(data);
                const token =
                  parsed.choices?.[0]?.delta?.content ?? parsed.token ?? "";
                accumulated += token;

                setMessages((prev) => {
                  const existing = prev.find((m) => m.id === assistantId);
                  if (existing) {
                    return prev.map((m) =>
                      m.id === assistantId
                        ? { ...m, content: accumulated }
                        : m
                    );
                  }
                  return [
                    ...prev,
                    {
                      id: assistantId,
                      role: "assistant" as const,
                      content: accumulated,
                      timestamp: Date.now(),
                    },
                  ];
                });
              } catch {
                // Skip malformed chunks
              }
            }
          }
        }

        if (accumulated) {
          // Persist the final streamed message to localStorage
          // Don't use addMessage (which appends) — update the conversation directly
          // since the message was already added to local state during streaming
          const conv = getConversation(characterId);
          const alreadyExists = conv.messages.some((m) => m.id === assistantId);
          if (!alreadyExists) {
            conv.messages.push({
              id: assistantId,
              role: "assistant",
              content: accumulated,
              timestamp: Date.now(),
            });
          } else {
            conv.messages = conv.messages.map((m) =>
              m.id === assistantId ? { ...m, content: accumulated } : m
            );
          }
          conv.lastMessageAt = Date.now();
          saveConversation(conv);
          incrementDailyMessageCount();
          msgCountRef.current++;
          // Auth nudge after 5 messages for guests
          if (msgCountRef.current >= 5 && !authUser && !nudgeShownRef.current) {
            nudgeShownRef.current = true;
            const nudgeMsg: ChatMessage = {
              id: `nudge-${Date.now()}`, role: "assistant",
              content: "💡 Sign in to keep your chat history across devices → [Sign In](/auth)",
              timestamp: Date.now(),
            };
            setMessages((prev) => [...prev, nudgeMsg]);
          }
          if (settings.soundEnabled) playNotificationSound();
        }
      } catch {
        const errorMsg: ChatMessage = {
          id: generateId(),
          role: "assistant",
          content: "Sorry, I couldn't respond right now. Try again?",
          timestamp: Date.now(),
        };
        addMessage(characterId, errorMsg);
        setMessages((prev) => [...prev, errorMsg]);
      } finally {
        setIsTyping(false);
      }
    },
    [input, character, characterId, settings]
  );

  const handlePhotoRequest = useCallback(async () => {
    if (!character) return;

    setPhotoMode(true);

    const placeholderMsg: ChatMessage = {
      id: generateId(),
      role: "assistant",
      content: "*takes a selfie for you \ud83d\udcf8*\nOne sec babe...",
      timestamp: Date.now(),
    };
    const conv = addMessage(characterId, placeholderMsg);
    setMessages(conv.messages);

    try {
      const res = await fetch("/api/generate/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          characterId: character.id,
          prompt: "",
          width: 768,
          height: 1024,
          steps: 30,
          cfgScale: 7,
        }),
      });

      if (!res.ok) throw new Error("Image generation failed");

      const data = await res.json();
      const imageUrl = data.imageUrl ?? data.url ?? "";

      // Update message in local state AND persist to localStorage
      setMessages((prev) => {
        const updated = prev.map((m) =>
          m.id === placeholderMsg.id ? { ...m, imageUrl } : m
        );
        // Re-save the full conversation with the imageUrl
        const conv = getConversation(characterId);
        conv.messages = conv.messages.map((m) =>
          m.id === placeholderMsg.id ? { ...m, imageUrl } : m
        );
        saveConversation(conv);
        return updated;
      });

      const followup =
        PHOTO_FOLLOWUPS[Math.floor(Math.random() * PHOTO_FOLLOWUPS.length)];
      const followupMsg: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: followup,
        timestamp: Date.now(),
      };
      const updated = addMessage(characterId, followupMsg);
      setMessages(updated.messages);
      if (settings.soundEnabled) playNotificationSound();
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === placeholderMsg.id
            ? { ...m, content: "Hmm, the photo didn't work. Try again?" }
            : m
        )
      );
    }
  }, [character, characterId, settings.soundEnabled]);

  const handleSettingsChange = useCallback(
    (newSettings: ChatSettings) => {
      setSettings(newSettings);
      updateSettings(characterId, newSettings);
    },
    [characterId]
  );

  const handleNewChat = useCallback(() => {
    clearConversation(characterId);
    setMessages([]);
    hasInitRef.current = false;
    // Re-trigger greeting
    const greeting = characterGreetings[characterId];
    if (greeting) {
      const greetingMsg: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: greeting,
        timestamp: Date.now(),
        isGreeting: true,
      };
      const updated = addMessage(characterId, greetingMsg);
      markGreetingSent(characterId);
      setMessages(updated.messages);
    }
  }, [characterId]);

  const handleDeleteChat = useCallback(() => {
    deleteConversation(characterId);
    router.push("/chat");
  }, [characterId, router]);

  if (!character) {
    return (
      <div className="fixed inset-0 md:left-60 flex items-center justify-center bg-[#0A0A0F]">
        <div className="text-center space-y-4">
          <p className="text-[#F0EDE6] text-xl font-display">
            Character not found
          </p>
          <Link
            href="/chat"
            className="inline-block px-6 py-2 rounded-button bg-[#14141F] border border-white/[0.06] text-[#8A8692] hover:text-[#F0EDE6] transition-colors"
          >
            Back to Chats
          </Link>
        </div>
      </div>
    );
  }

  const defaultChips = [
    "Tell me more",
    "Send me a photo \ud83d\udcf8",
    "What are you wearing?",
  ];
  const photoChips = [
    "You look amazing \ud83d\ude0d",
    "Take another one",
    "Show me more",
  ];
  const quickReplies = photoMode ? photoChips : defaultChips;

  return (
    <div className="fixed inset-0 md:left-60 flex flex-col bg-[#0A0A0F] overflow-hidden">
      {/* Background avatar blur */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={character.avatarUrl}
          alt=""
          className="w-[600px] h-[600px] object-cover opacity-[0.06] blur-3xl"
        />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center gap-3 px-4 py-3 border-b border-white/[0.06] bg-[#0A0A0F]/80 backdrop-blur-md">
        <Link
          href="/chat"
          className="p-2 rounded-button hover:bg-white/[0.06] transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#8A8692]" />
        </Link>

        <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/[0.06] flex-shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={character.avatarUrl}
            alt={character.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-[#F0EDE6] font-sans font-medium text-sm truncate">
            {character.name}
          </p>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] text-emerald-400">Online</span>
          </div>
        </div>

        {/* Settings toggle for mobile */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="lg:hidden p-2 rounded-button hover:bg-white/[0.06] transition-colors"
        >
          <Settings className="w-5 h-5 text-[#8A8692]" />
        </button>
      </header>

      {/* Main content */}
      <div className="relative z-10 flex flex-1 overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {messages.map((msg, idx) => {
            const isUser = msg.role === "user";
            const isFirstInGroup =
              idx === 0 || messages[idx - 1].role !== msg.role;
            const isLastUserBeforeAssistant =
              isUser &&
              idx < messages.length - 1 &&
              messages[idx + 1]?.role === "assistant";

            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? "justify-end" : "justify-start"} group`}
              >
                {!isUser && isFirstInGroup && (
                  <div className="w-7 h-7 rounded-full overflow-hidden border border-white/[0.06] mr-2 mt-1 flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={character.avatarUrl}
                      alt={character.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                {!isUser && !isFirstInGroup && (
                  <div className="w-7 mr-2 flex-shrink-0" />
                )}

                <div className="max-w-[75%] space-y-1">
                  <div
                    className={`px-4 py-2.5 text-sm leading-relaxed ${
                      isUser
                        ? "bg-[#C2506A]/20 text-[#F0EDE6] rounded-2xl rounded-br-md"
                        : "bg-[#14141F] border border-white/[0.06] text-[#F0EDE6] rounded-2xl rounded-bl-md"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    {msg.imageUrl && (
                      <div className="mt-2 rounded-card overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={msg.imageUrl}
                          alt="Generated"
                          className="w-full max-w-[280px] rounded-card"
                        />
                      </div>
                    )}
                    {!msg.imageUrl &&
                      msg.content.includes("One sec babe") && (
                        <div className="mt-2 w-[280px] h-[380px] rounded-card bg-white/[0.03] animate-pulse" />
                      )}
                  </div>

                  {/* Timestamp on hover */}
                  <p className="text-[10px] text-[#8A8692]/0 group-hover:text-[#8A8692]/60 transition-all duration-200 px-1">
                    {formatTime(msg.timestamp)}
                  </p>

                  {/* Seen indicator */}
                  {isUser && isLastUserBeforeAssistant && (
                    <p className="text-[10px] text-[#8A8692]/30 text-right pr-1">
                      Seen
                    </p>
                  )}
                </div>
              </div>
            );
          })}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="w-7 h-7 rounded-full overflow-hidden border border-white/[0.06] mr-2 mt-1 flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={character.avatarUrl}
                  alt={character.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#14141F] border border-white/[0.06] px-4 py-2.5 rounded-2xl rounded-bl-md">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-[#8A8692]">
                    {character.name} is typing
                  </span>
                  <span className="flex gap-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8A8692] animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8A8692] animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8A8692] animate-bounce [animation-delay:300ms]" />
                  </span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Right sidebar — always visible on desktop, toggled on mobile */}
        <ChatSettingsPanel
          character={character}
          settings={settings}
          onSettingsChange={handleSettingsChange}
          onNewChat={handleNewChat}
          onDeleteChat={handleDeleteChat}
          onClose={() => setShowSettings(false)}
        />
      </div>

      {/* Quick replies */}
      {messages.length > 0 && !isTyping && (
        <div className="relative z-10 flex gap-2 px-4 pb-2 overflow-x-auto">
          {quickReplies.map((chip) => (
            <button
              key={chip}
              onClick={() => {
                if (chip.includes("photo") || chip.includes("another")) {
                  handlePhotoRequest();
                } else {
                  handleSend(chip);
                }
              }}
              className="flex-shrink-0 px-3 py-1.5 rounded-full bg-[#14141F] border border-white/[0.06] text-xs text-[#8A8692] hover:text-[#F0EDE6] hover:border-[#D4A853]/30 transition-all duration-200"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {/* Input area */}
      <div className="relative z-10 px-4 py-3 bg-[#0A0A0F]/40 backdrop-blur-md border-t border-white/[0.06]">
        <div className="flex items-center gap-2">
          <button
            onClick={handlePhotoRequest}
            className="p-2.5 rounded-button hover:bg-white/[0.06] transition-colors"
          >
            <Camera className="w-5 h-5 text-[#8A8692]" />
          </button>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={`Say something to ${character.name}...`}
            className="flex-1 bg-[#14141F] border border-white/[0.06] rounded-full px-4 py-2.5 text-sm text-[#F0EDE6] placeholder:text-[#8A8692]/50 focus:outline-none focus:border-[#D4A853]/30 transition-colors"
          />

          <button
            className="p-2.5 rounded-button opacity-30 cursor-not-allowed"
            title="Coming soon"
          >
            <Mic className="w-5 h-5 text-[#8A8692]" />
          </button>

          <button
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="p-2.5 rounded-full bg-[#D4A853] hover:bg-[#D4A853]/90 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
          >
            <Send className="w-4 h-4 text-[#0A0A0F]" />
          </button>
        </div>
      </div>
      {showLimitModal && <DailyLimitModal title="Daily Message Limit" message={`You've sent ${getDailyMessageCount()} of 20 free messages today.`} onClose={() => setShowLimitModal(false)} />}
      {showCoinModal && <NotEnoughCoinsModal needed={1} current={wallet.balance} onClose={() => setShowCoinModal(false)} />}
    </div>
  );
}
