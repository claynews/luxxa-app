"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Heart, Maximize2, X, MessageCircle, Wand2 } from "lucide-react";
import { characters as officialCharacters, type Character } from "@/lib/characters";
import { loadCustomCharacters } from "@/lib/data/custom-characters";

const CATEGORIES = [
  "All", "College", "MILF", "Petite", "Curvy", "Athletic",
  "Blonde", "Redhead", "Alt", "Mature",
];

export default function ExploreContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") ?? "";
  const [activeTab, setActiveTab] = useState("All");
  const [detailChar, setDetailChar] = useState<Character | null>(null);

  const [allCharacters, setAllCharacters] = useState<Character[]>(officialCharacters);

  useEffect(() => {
    const custom = loadCustomCharacters().filter((c) => c.tags.includes("public"));
    setAllCharacters([...officialCharacters, ...custom]);
  }, []);

  const filtered = useMemo(() => {
    return allCharacters.filter((c) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (
          !c.name.toLowerCase().includes(q) &&
          !c.tags.some((t) => t.toLowerCase().includes(q)) &&
          !c.ethnicity.toLowerCase().includes(q)
        ) return false;
      }
      if (activeTab !== "All") {
        const tl = activeTab.toLowerCase();
        if (
          !c.tags.some((t) => t.toLowerCase().includes(tl)) &&
          !c.bodyType.toLowerCase().includes(tl) &&
          !c.hairColor.toLowerCase().includes(tl)
        ) return false;
      }
      return true;
    });
  }, [searchQuery, activeTab, allCharacters]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight font-display">Explore</h1>
        <p className="mt-1 text-sm text-text-muted">
          Meet your AI companions. Tap to preview, or swipe to browse.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-3 -mx-4 px-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              activeTab === cat
                ? "bg-rose text-white shadow-[0_0_12px_rgba(194,80,106,0.3)]"
                : "bg-surface text-text-muted border border-white/[0.06] hover:text-text-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {searchQuery && (
        <div className="mt-3 text-sm text-text-muted">
          Results for <span className="text-gold font-medium">&ldquo;{searchQuery}&rdquo;</span>
        </div>
      )}

      <div className="mt-4 mb-4 text-sm text-text-muted">
        {filtered.length} companion{filtered.length !== 1 ? "s" : ""}
      </div>

      {/* Character grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((char) => (
          <button
            key={char.id}
            onClick={() => setDetailChar(char)}
            className="group relative block overflow-hidden rounded-card border border-white/[0.06] transition-all duration-200 ease-out hover:scale-[1.02] hover:border-gold/40 hover:shadow-[0_0_20px_rgba(212,168,83,0.15)] text-left"
          >
            <div className="aspect-[2/3] w-full relative overflow-hidden bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={char.avatarUrl}
                alt={char.name}
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="font-display text-lg font-semibold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                  {char.name}, {char.age}
                </h3>
                <p className="mt-0.5 text-xs text-white/70 line-clamp-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                  {char.personality}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-16 text-center">
          <p className="text-text-muted text-lg">No characters match these filters.</p>
          <button onClick={() => setActiveTab("All")} className="mt-3 text-sm text-gold hover:text-gold-hover transition-colors">
            Clear filters
          </button>
        </div>
      )}

      {/* ── TikTok-style Detail Overlay ── */}
      {detailChar && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setDetailChar(null)}
        >
          <div
            className="relative w-full max-w-md mx-4 h-[85vh] max-h-[700px] rounded-2xl overflow-hidden animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Full-screen image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={detailChar.avatarUrl}
              alt={detailChar.name}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

            {/* Close button */}
            <button
              onClick={() => setDetailChar(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/40 backdrop-blur-sm text-white/80 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Floating action buttons (right side) */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-10">
              <button className="p-3 rounded-full bg-black/40 backdrop-blur-sm text-white/80 hover:text-rose transition-colors">
                <Heart className="w-5 h-5" />
              </button>
              <Link
                href={`/characters/${detailChar.id}`}
                className="p-3 rounded-full bg-black/40 backdrop-blur-sm text-white/80 hover:text-gold transition-colors"
              >
                <Maximize2 className="w-5 h-5" />
              </Link>
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
              {/* Name + tagline */}
              <Link href={`/characters/${detailChar.id}`} className="block hover:opacity-80 transition-opacity">
                <h2 className="text-2xl font-bold font-display text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
                  {detailChar.name}, {detailChar.age}
                </h2>
                <p className="mt-0.5 text-sm text-white/70 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                  {detailChar.personality}
                </p>
              </Link>

              {/* Tags */}
              <div className="flex gap-1.5 mt-2">
                {detailChar.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="px-2 py-0.5 text-[10px] rounded-full bg-white/10 text-white/70 capitalize backdrop-blur-sm">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 mt-4">
                <Link
                  href={`/generate?character=${detailChar.id}`}
                  onClick={() => setDetailChar(null)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-button border border-white/30 text-white font-medium text-sm hover:bg-white/10 transition-colors backdrop-blur-sm"
                >
                  <Wand2 className="w-4 h-4" />
                  Generate
                </Link>
                <Link
                  href={`/chat/${detailChar.id}`}
                  onClick={() => setDetailChar(null)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-button bg-rose hover:bg-rose-hover text-white font-medium text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
