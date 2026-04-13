"use client";

import { Heart, MessageCircle } from "lucide-react";
import { characters } from "@/lib/characters";

export default function FeedPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-display">Feed</h1>
        <p className="mt-1 text-sm text-text-muted">See what the community is creating</p>
      </div>

      <div className="space-y-6">
        {characters.map((char) => (
          <div key={char.id} className="rounded-card bg-surface border border-white/[0.06] overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-white/[0.06]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={char.avatarUrl} alt={char.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">{char.name}</p>
                <p className="text-[10px] text-text-muted">@luxxa · 2h ago</p>
              </div>
            </div>
            <div className="aspect-[4/5] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={char.avatarUrl} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center gap-5 px-4 py-3">
              <button className="flex items-center gap-1.5 text-text-muted hover:text-rose transition-colors">
                <Heart className="w-5 h-5" /><span className="text-xs">{Math.floor(Math.random() * 500 + 50)}</span>
              </button>
              <button className="flex items-center gap-1.5 text-text-muted hover:text-gold transition-colors">
                <MessageCircle className="w-5 h-5" /><span className="text-xs">{Math.floor(Math.random() * 30 + 5)}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
