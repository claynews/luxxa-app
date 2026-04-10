"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { seedCharacters } from "@/lib/data/seed-characters";

interface ChatListPanelProps {
  activeCharacterId: string;
}

export default function ChatListPanel({ activeCharacterId }: ChatListPanelProps) {
  return (
    <div className="hidden lg:flex flex-col w-72 flex-shrink-0 border-r border-white/[0.06] bg-surface/50 backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 h-14 border-b border-white/[0.06]">
        <h2 className="text-sm font-semibold text-text-primary">Your Chats</h2>
        <Link
          href="/create"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-button bg-rose hover:bg-rose-hover text-white text-xs font-medium transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          New Chat
        </Link>
      </div>

      {/* Chat list */}
      <div className="flex-1 overflow-y-auto">
        {seedCharacters.map((char) => {
          const isActive = char.id === activeCharacterId;
          return (
            <Link
              key={char.id}
              href={`/chat/${char.id}`}
              className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                isActive
                  ? "bg-white/[0.06]"
                  : "hover:bg-white/[0.03]"
              }`}
            >
              <div className="relative flex-shrink-0">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-white/[0.06]">
                  <Image
                    src={char.imageUrl}
                    alt={char.name}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Online dot */}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-surface" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-sm font-medium truncate ${
                      isActive ? "text-gold" : "text-text-primary"
                    }`}
                  >
                    {char.name}
                  </span>
                  <span className="text-[10px] text-text-muted/50 flex-shrink-0 ml-2">
                    now
                  </span>
                </div>
                <p className="text-xs text-text-muted truncate mt-0.5">
                  Sent a message
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
