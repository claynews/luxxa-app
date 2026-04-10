"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Plus } from "lucide-react";
import { seedCharacters } from "@/lib/data/seed-characters";
import ChatListPanel from "@/components/chat/ChatListPanel";

export default function ChatIndexPage() {
  return (
    <div className="fixed inset-0 md:left-60 flex bg-background">
      {/* Left: Chat list panel (desktop) */}
      <ChatListPanel activeCharacterId="" />

      {/* Center: Select a companion */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between px-4 h-14 border-b border-white/[0.06] bg-surface/30 backdrop-blur-md lg:hidden">
          <h2 className="text-sm font-semibold text-text-primary">Chats</h2>
          <Link
            href="/create"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-button bg-rose hover:bg-rose-hover text-white text-xs font-medium transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            New
          </Link>
        </header>

        {/* Main area */}
        <div className="flex-1 overflow-y-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-surface border border-white/[0.06] flex items-center justify-center mb-4">
              <MessageCircle className="w-7 h-7 text-text-muted" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Select a companion to start chatting
            </h1>
            <p className="mt-2 text-sm text-text-muted">
              Pick someone below or browse the explore page to find your match.
            </p>

            {/* Character avatar grid */}
            <div className="mt-8 grid grid-cols-3 sm:grid-cols-4 gap-4">
              {seedCharacters.map((char) => (
                <Link
                  key={char.id}
                  href={`/chat/${char.id}`}
                  className="group flex flex-col items-center gap-2 p-3 rounded-card bg-surface border border-white/[0.06] hover:border-gold/30 hover:shadow-[0_0_16px_rgba(212,168,83,0.1)] transition-all duration-200"
                >
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/[0.06] group-hover:border-gold/30 transition-colors">
                      <Image
                        src={char.imageUrl}
                        alt={char.name}
                        width={56}
                        height={56}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-surface" />
                  </div>
                  <span className="text-xs font-medium text-text-primary group-hover:text-gold transition-colors truncate w-full text-center">
                    {char.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
