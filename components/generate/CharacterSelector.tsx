"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, UserX } from "lucide-react";
import { seedCharacters } from "@/lib/data/seed-characters";
import type { SeedCharacter } from "@/lib/data/seed-characters";

interface CharacterSelectorProps {
  onSelect: (character: SeedCharacter | null) => void;
}

export default function CharacterSelector({
  onSelect,
}: CharacterSelectorProps) {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("any");

  const filtered = seedCharacters.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesGender = gender === "any" || c.gender === gender;
    return matchesSearch && matchesGender;
  });

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          placeholder="Search characters..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-background rounded-button text-sm text-text-primary placeholder:text-text-muted border border-white/[0.06] focus:border-gold/40 focus:outline-none transition-colors"
        />
      </div>

      {/* Filter row */}
      <div className="flex gap-2">
        {["any", "female", "male"].map((g) => (
          <button
            key={g}
            onClick={() => setGender(g)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              gender === g
                ? "bg-rose text-white"
                : "bg-background text-text-muted border border-white/[0.06] hover:text-text-primary"
            }`}
          >
            {g === "any" ? "All" : g.charAt(0).toUpperCase() + g.slice(1)}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* Freeplay card */}
        <button
          onClick={() => onSelect(null)}
          className="flex flex-col items-center justify-center gap-2 aspect-[3/4] rounded-card border border-dashed border-white/[0.12] bg-background hover:border-gold/30 transition-colors"
        >
          <UserX className="w-8 h-8 text-text-muted" />
          <span className="text-xs font-medium text-text-muted">Freeplay</span>
        </button>

        {/* Character cards */}
        {filtered.map((char) => (
          <button
            key={char.id}
            onClick={() => onSelect(char)}
            className="group relative aspect-[3/4] rounded-card overflow-hidden border border-white/[0.06] hover:border-gold/40 hover:shadow-[0_0_12px_rgba(212,168,83,0.1)] transition-all duration-200"
          >
            <Image
              src={char.imageUrl}
              alt={char.name}
              fill
              sizes="200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="absolute bottom-2 left-2 text-xs font-medium text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
              {char.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
