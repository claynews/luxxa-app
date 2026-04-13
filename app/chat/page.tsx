"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { characters } from "@/lib/characters";
import ChatListPanel from "@/components/chat/ChatListPanel";

export default function ChatIndexPage() {
  return (
    <div className="fixed inset-0 md:left-60 flex bg-[#0A0A0F]">
      {/* Left: Chat list sidebar */}
      <ChatListPanel activeCharacterId="" />

      {/* Center: Selection prompt */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="max-w-lg w-full text-center space-y-8">
          <div className="space-y-3">
            <div className="w-16 h-16 rounded-full bg-[#14141F] border border-white/[0.06] flex items-center justify-center mx-auto">
              <MessageCircle className="w-7 h-7 text-[#D4A853]" />
            </div>
            <h1 className="text-2xl font-display text-[#F0EDE6]">
              Select a companion
            </h1>
            <p className="text-sm text-[#8A8692]">
              Choose someone to start chatting with
            </p>
          </div>

          {/* Character avatar grid */}
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 justify-items-center">
            {characters.map((char) => (
              <Link
                key={char.id}
                href={`/chat/${char.id}`}
                className="group flex flex-col items-center gap-1.5"
              >
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/[0.06] group-hover:border-[#D4A853]/50 transition-all duration-200 group-hover:scale-105">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={char.avatarUrl}
                    alt={char.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[11px] text-[#8A8692] group-hover:text-[#F0EDE6] transition-colors">
                  {char.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
