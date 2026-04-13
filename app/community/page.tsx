"use client";

import { Users, Crown, Star } from "lucide-react";
import { characters } from "@/lib/characters";

export default function CommunityPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-display">Community</h1>
        <p className="mt-1 text-sm text-text-muted">Connect with creators and share your creations</p>
      </div>

      {/* Featured creators */}
      <div className="rounded-card bg-surface border border-white/[0.06] p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Crown className="w-5 h-5 text-gold" />
          <h2 className="text-lg font-display font-semibold">Top Creators</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {characters.slice(0, 4).map((char) => (
            <div key={char.id} className="flex flex-col items-center gap-2 p-4 rounded-card bg-background border border-white/[0.06]">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gold/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={char.avatarUrl} alt={char.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-sm font-medium text-text-primary">{char.name}</p>
              <div className="flex items-center gap-1 text-xs text-gold">
                <Star className="w-3 h-3 fill-gold" />
                <span>{(4 + Math.random()).toFixed(1)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Community stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Members", value: "10,247", icon: Users },
          { label: "Characters", value: "3,891", icon: Crown },
          { label: "Images", value: "127,503", icon: Star },
        ].map((stat) => (
          <div key={stat.label} className="rounded-card bg-surface border border-white/[0.06] p-4 text-center">
            <stat.icon className="w-5 h-5 text-gold mx-auto mb-2" />
            <p className="text-xl font-bold text-text-primary">{stat.value}</p>
            <p className="text-xs text-text-muted mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-card bg-surface border border-white/[0.06] p-8 text-center">
        <p className="text-text-muted">More community features coming soon</p>
      </div>
    </div>
  );
}
