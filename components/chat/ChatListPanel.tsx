"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getActiveChatIds } from "@/lib/data/chat-store";
import { getCharacter } from "@/lib/characters";

interface ChatListPanelProps {
  activeCharacterId: string;
}

function timeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function ChatListPanel({ activeCharacterId }: ChatListPanelProps) {
  const [activeChats, setActiveChats] = useState<
    { characterId: string; lastMessageAt: number; lastMessage: string }[]
  >([]);

  useEffect(() => {
    setActiveChats(getActiveChatIds());
  }, []);

  return (
    <div className="hidden md:flex flex-col w-72 border-r border-white/[0.06] bg-[#0A0A0F]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
        <h2 className="text-sm font-sans font-medium text-[#F0EDE6]">
          Your Chats
        </h2>
        <Link
          href="/chat"
          className="p-1.5 rounded-button hover:bg-white/[0.06] transition-colors"
          title="New Chat"
        >
          <Plus className="w-4 h-4 text-[#8A8692]" />
        </Link>
      </div>

      {/* Chat list */}
      <div className="flex-1 overflow-y-auto">
        {activeChats.length === 0 ? (
          <div className="px-4 py-12 text-center">
            <p className="text-xs text-[#8A8692]">No conversations yet</p>
          </div>
        ) : (
          <div className="py-1">
            {activeChats.map((chat) => {
              const char = getCharacter(chat.characterId);
              if (!char) return null;
              const isActive = chat.characterId === activeCharacterId;

              return (
                <Link
                  key={chat.characterId}
                  href={`/chat/${chat.characterId}`}
                  className={`flex items-center gap-3 px-4 py-3 transition-colors duration-150 ${
                    isActive
                      ? "bg-white/[0.06]"
                      : "hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-white/[0.06] flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={char.avatarUrl}
                      alt={char.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-sans font-medium text-[#F0EDE6] truncate">
                        {char.name}
                      </p>
                      <span className="text-[10px] text-[#8A8692] flex-shrink-0 ml-2">
                        {timeAgo(chat.lastMessageAt)}
                      </span>
                    </div>
                    <p className="text-xs text-[#8A8692] truncate mt-0.5">
                      {chat.lastMessage}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
