"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Settings, Send, Camera, Mic } from "lucide-react";
import { getCharacterById } from "@/lib/data/seed-characters";
import ChatMessageBubble from "@/components/chat/ChatMessage";
import TypingIndicator from "@/components/chat/TypingIndicator";
import ChatListPanel from "@/components/chat/ChatListPanel";
import ChatSettingsPanel from "@/components/chat/ChatSettingsPanel";
import SuggestedReplies from "@/components/chat/SuggestedReplies";
import CoinBalanceBar from "@/components/chat/CoinBalanceBar";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function ChatPage() {
  const params = useParams();
  const characterId = params.characterId as string;
  const character = getCharacterById(characterId);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Show suggestions after AI responds
  useEffect(() => {
    if (messages.length > 0) {
      const lastMsg = messages[messages.length - 1];
      if (lastMsg.role === "assistant" && lastMsg.content.length > 0) {
        setShowSuggestions(true);
      }
    }
  }, [messages]);

  if (!character) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl font-bold text-text-primary">404</h1>
        <p className="mt-2 text-text-muted">Character not found.</p>
        <Link
          href="/"
          className="mt-6 px-5 py-2.5 text-sm font-medium rounded-button bg-surface border border-white/[0.06] text-text-primary hover:border-gold/30 transition-colors"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  async function handleSend(text?: string) {
    const messageText = text ?? input.trim();
    if (!messageText || isTyping || !character) return;

    setShowSuggestions(false);

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: messageText,
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);

    try {
      const apiMessages = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await fetch("/api/chat/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          characterId: character.id,
          messages: apiMessages,
        }),
      });

      if (!response.ok) {
        const errBody = await response.json().catch(() => null);
        throw new Error(
          errBody?.error ?? `API error: ${response.status}`
        );
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let assistantContent = "";
      const assistantId = `msg-${Date.now()}-ai`;

      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "", timestamp: new Date() },
      ]);
      setIsTyping(false);

      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();
          if (data === "[DONE]") continue;

          try {
            const parsed = JSON.parse(data);
            const delta = parsed.choices?.[0]?.delta?.content;
            if (delta) {
              assistantContent += delta;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: assistantContent }
                    : m
                )
              );
            }
          } catch {
            // Skip unparseable chunks
          }
        }
      }
    } catch (error) {
      setIsTyping(false);
      const errorMsg =
        error instanceof Error ? error.message : "Something went wrong";
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}-err`,
          role: "assistant",
          content: `*Sorry, I couldn't respond right now. (${errorMsg})*`,
          timestamp: new Date(),
        },
      ]);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleSuggestionClick(text: string) {
    setShowSuggestions(false);
    handleSend(text);
  }

  return (
    <div className="fixed inset-0 md:left-60 flex bg-background">
      {/* Left: Chat list panel */}
      <ChatListPanel activeCharacterId={characterId} />

      {/* Center: Main chat area */}
      <div className="flex-1 flex flex-col relative min-w-0">
        {/* Blurred character background */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={character.imageUrl}
            alt=""
            fill
            className="object-cover scale-110 blur-3xl opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-background/70" />
        </div>

        {/* Chat header */}
        <header className="relative z-10 flex items-center gap-3 px-4 h-14 border-b border-white/[0.06] bg-background/40 backdrop-blur-md">
          <Link
            href="/chat"
            className="p-1.5 -ml-1 rounded-button text-text-muted hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>

          <div className="w-9 h-9 rounded-full overflow-hidden border border-white/[0.06] flex-shrink-0">
            <Image
              src={character.imageUrl}
              alt={character.name}
              width={36}
              height={36}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-semibold text-text-primary truncate">
              {character.name}
            </h2>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-[11px] text-text-muted">Online</span>
            </div>
          </div>

          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`p-2 rounded-button transition-colors ${
              showSettings
                ? "text-gold"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            <Settings className="w-5 h-5" />
          </button>
        </header>

        {/* Coin balance bar */}
        <div className="relative z-10">
          <CoinBalanceBar />
        </div>

        {/* Messages area */}
        <div className="relative z-10 flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* Welcome message */}
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center px-4">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gold/30 mb-4">
                <Image
                  src={character.imageUrl}
                  alt={character.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display text-xl font-semibold text-text-primary">
                {character.name}
              </h3>
              <p className="mt-1 text-sm text-text-muted max-w-sm">
                {character.tagline}
              </p>
              <p className="mt-4 text-xs text-text-muted/50">
                Send a message to start chatting
              </p>
            </div>
          )}

          {messages.map((msg) => (
            <ChatMessageBubble
              key={msg.id}
              role={msg.role}
              content={msg.content}
              characterName={character.name}
              characterImageUrl={character.imageUrl}
              timestamp={msg.timestamp}
            />
          ))}

          {isTyping && (
            <TypingIndicator
              characterImageUrl={character.imageUrl}
              characterName={character.name}
            />
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested replies + input area */}
        <div className="relative z-10 border-t border-white/[0.06] bg-background/40 backdrop-blur-md">
          {/* Suggested replies */}
          {showSuggestions && !isTyping && (
            <div className="px-4 pt-2.5">
              <SuggestedReplies
                onSelect={handleSuggestionClick}
                hasMessages={messages.length > 0}
              />
            </div>
          )}

          {/* Input */}
          <div className="flex items-center gap-2 px-4 py-3">
            <button className="p-2.5 rounded-button text-text-muted hover:text-rose transition-colors flex-shrink-0">
              <Camera className="w-5 h-5" />
            </button>

            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                placeholder="Say something..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full px-4 py-2.5 bg-surface rounded-full text-sm text-text-primary placeholder:text-text-muted border border-white/[0.06] focus:border-gold/40 focus:outline-none transition-colors"
              />
            </div>

            <button className="p-2.5 rounded-button text-text-muted hover:text-gold transition-colors flex-shrink-0">
              <Mic className="w-5 h-5" />
            </button>

            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              className="p-2.5 rounded-full bg-gold hover:bg-gold-hover disabled:opacity-40 disabled:cursor-not-allowed text-black transition-colors flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Right: Settings panel */}
      {showSettings && (
        <ChatSettingsPanel
          character={character}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
