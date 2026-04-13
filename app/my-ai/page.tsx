"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Trash2, Sparkles, MessageCircle, Camera, MoreVertical, X, Heart, Maximize2, Globe, Lock, Wand2, Flag, Share2 } from "lucide-react";
import { loadCustomCharacters, deleteCustomCharacter, saveCustomCharacters } from "@/lib/data/custom-characters";
import type { Character } from "@/lib/characters";

export default function MyAIPage() {
  const [chars, setChars] = useState<Character[]>([]);
  const [detailChar, setDetailChar] = useState<Character | null>(null);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);

  useEffect(() => { setChars(loadCustomCharacters()); }, []);

  function handleDelete(id: string) {
    if (!confirm("Delete this character? This cannot be undone.")) return;
    deleteCustomCharacter(id);
    setChars(loadCustomCharacters());
    setMenuOpen(null);
    if (detailChar?.id === id) setDetailChar(null);
  }

  function togglePublic(id: string) {
    const updated = chars.map((c) => {
      if (c.id !== id) return c;
      const isPublic = c.tags.includes("public");
      const newTags = isPublic ? c.tags.filter((t) => t !== "public") : [...c.tags, "public"];
      return { ...c, tags: newTags };
    });
    saveCustomCharacters(updated);
    setChars(updated);
    setMenuOpen(null);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold font-display">My AI</h1>
          <p className="mt-1 text-sm text-text-muted">Your custom AI companions</p>
        </div>
        <Link href="/create" className="flex items-center gap-2 px-5 py-2.5 rounded-button bg-rose hover:bg-rose-hover text-white font-medium text-sm transition-colors">
          <Plus className="w-4 h-4" />Create New
        </Link>
      </div>

      {chars.length === 0 ? (
        /* Empty state — sparkle card */
        <div className="flex flex-col items-center justify-center py-16">
          <Link href="/create" className="group relative w-full max-w-md p-8 rounded-2xl bg-surface border-2 border-rose/30 hover:border-rose/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(194,80,106,0.15)] text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-rose/5 to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-rose/10 border border-rose/20 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-7 h-7 text-rose" />
              </div>
              <h2 className="text-xl font-display text-text-primary">Create your own custom character</h2>
              <p className="mt-2 text-sm text-text-muted">Design appearance, personality, and backstory</p>
              <span className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-button bg-rose text-white font-medium text-sm">
                Start Creating <span className="text-lg">→</span>
              </span>
            </div>
          </Link>
        </div>
      ) : (
        /* Character grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {chars.map((char) => (
            <div key={char.id} className="relative group rounded-card overflow-hidden border border-white/[0.06] hover:border-gold/30 transition-all">
              {/* Card body — click opens detail modal */}
              <button onClick={() => { setDetailChar(char); setMenuOpen(null); }} className="w-full text-left">
                <div className="aspect-[2/3] relative overflow-hidden bg-surface">
                  {char.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={char.avatarUrl} alt={char.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"><Sparkles className="w-10 h-10 text-text-muted/20" /></div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-lg font-display font-semibold text-white">{char.name}, {char.age}</h3>
                    <p className="text-xs text-white/70 mt-0.5 line-clamp-1">{char.personality}</p>
                  </div>
                </div>
              </button>

              {/* Bottom bar */}
              <div className="flex items-center justify-between px-3 py-2 bg-surface">
                <div className="flex items-center gap-1.5 text-xs text-text-muted">
                  <Heart className="w-3.5 h-3.5" /><span>0</span>
                </div>
                <span className={`px-2 py-0.5 text-[10px] rounded-full font-medium ${char.tags.includes("public") ? "bg-rose/10 text-rose" : "bg-white/[0.06] text-text-muted"}`}>
                  {char.tags.includes("public") ? "Public" : "Private"}
                </span>
              </div>

              {/* Floating action buttons — top-right */}
              <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <Link href={`/chat/${char.id}`} className="p-2 rounded-full bg-black/50 backdrop-blur-sm text-white/80 hover:text-gold transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </Link>
                <Link href={`/generate?character=${char.id}`} className="p-2 rounded-full bg-black/50 backdrop-blur-sm text-white/80 hover:text-rose transition-colors">
                  <Camera className="w-4 h-4" />
                </Link>
                <div className="relative">
                  <button onClick={(e) => { e.stopPropagation(); setMenuOpen(menuOpen === char.id ? null : char.id); }} className="p-2 rounded-full bg-black/50 backdrop-blur-sm text-white/80 hover:text-white transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                  {menuOpen === char.id && (
                    <div className="absolute right-0 top-10 w-40 py-1 bg-surface border border-white/[0.06] rounded-card shadow-xl z-20 animate-fade-in" onClick={(e) => e.stopPropagation()}>
                      <button onClick={() => togglePublic(char.id)} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
                        {char.tags.includes("public") ? <><Lock className="w-3.5 h-3.5" />Make Private</> : <><Globe className="w-3.5 h-3.5" />Make Public</>}
                      </button>
                      <button onClick={() => handleDelete(char.id)} className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose hover:bg-rose/5 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Detail Modal ── */}
      {detailChar && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={() => setDetailChar(null)}>
          <div className="relative w-full max-w-md mx-4 max-h-[90vh] bg-surface rounded-2xl overflow-hidden animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setDetailChar(null)} className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/40 text-white/80 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>

            {/* Image */}
            <div className="aspect-[3/4] relative overflow-hidden">
              {detailChar.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={detailChar.avatarUrl} alt={detailChar.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-background flex items-center justify-center"><Sparkles className="w-12 h-12 text-text-muted/20" /></div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* Info overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <h2 className="text-2xl font-display font-bold text-white">{detailChar.name}, {detailChar.age} <span className="text-base">♀</span></h2>
                <p className="text-sm text-white/70 mt-0.5">{detailChar.personality}</p>

                {/* Action row */}
                <div className="flex items-center gap-3 mt-2">
                  <Link href={`/characters/${detailChar.id}`} className="p-1.5 text-white/60 hover:text-white transition-colors"><Maximize2 className="w-4 h-4" /></Link>
                  <button className="flex items-center gap-1 text-white/60 hover:text-rose transition-colors"><Heart className="w-4 h-4" /><span className="text-xs">0</span></button>
                  <button className="text-white/60 hover:text-white transition-colors"><Share2 className="w-4 h-4" /></button>
                  <button className="text-white/60 hover:text-white transition-colors ml-auto"><Flag className="w-4 h-4" /></button>
                </div>

                {/* Tags */}
                <div className="flex gap-1.5 mt-2 flex-wrap">
                  {detailChar.tags.filter((t) => t !== "public" && t !== "private").slice(0, 3).map((tag) => (
                    <span key={tag} className="px-2 py-0.5 text-[10px] rounded-full bg-white/10 text-white/70 capitalize">{tag}</span>
                  ))}
                  {detailChar.tags.filter((t) => t !== "public" && t !== "private").length > 3 && (
                    <span className="px-2 py-0.5 text-[10px] rounded-full bg-white/10 text-white/70">+{detailChar.tags.filter((t) => t !== "public" && t !== "private").length - 3} more</span>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="flex gap-3 p-4 border-t border-white/[0.06]">
              <Link href={`/generate?character=${detailChar.id}`} onClick={() => setDetailChar(null)}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-button border border-white/20 text-text-primary font-medium text-sm hover:bg-white/[0.04] transition-colors">
                <Wand2 className="w-4 h-4" />Generate
              </Link>
              <Link href={`/chat/${detailChar.id}`} onClick={() => setDetailChar(null)}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-button bg-rose hover:bg-rose-hover text-white font-medium text-sm transition-colors">
                <MessageCircle className="w-4 h-4" />Chat
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
