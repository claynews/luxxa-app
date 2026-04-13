"use client";

import { useState } from "react";
import { Search, Diamond } from "lucide-react";
import type { Preset } from "@/lib/data/seed-presets";
import { getPresetCategories } from "@/lib/data/seed-presets";

interface PresetSelectorProps {
  presets: Preset[];
  onSelect: (preset: Preset) => void;
  columns?: 2 | 3;
}

export default function PresetSelector({
  presets,
  onSelect,
  columns = 3,
}: PresetSelectorProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showToast, setShowToast] = useState(false);

  const categories = getPresetCategories(presets);

  const filtered = presets.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat =
      activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const gridCols = columns === 2 ? "grid-cols-2" : "grid-cols-3";

  function handlePremiumClick() {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  }

  return (
    <div className="space-y-3 relative">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          placeholder="Search presets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-background rounded-button text-sm text-text-primary placeholder:text-text-muted border border-white/[0.06] focus:border-gold/40 focus:outline-none transition-colors"
        />
      </div>

      {/* Category tabs */}
      <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeCategory === cat
                ? "bg-rose text-white"
                : "bg-background text-text-muted hover:text-text-primary border border-white/[0.06]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className={`grid ${gridCols} gap-2.5`}>
        {/* Custom — premium */}
        <button
          onClick={handlePremiumClick}
          className="flex flex-col items-center justify-center gap-1.5 aspect-square rounded-card border border-dashed border-gold/30 bg-gold/[0.03] hover:bg-gold/[0.06] transition-colors cursor-pointer"
        >
          <Diamond className="w-5 h-5 text-gold" />
          <span className="text-[11px] font-medium text-gold">Custom</span>
        </button>

        {/* Create Preset — premium */}
        <button
          onClick={handlePremiumClick}
          className="flex flex-col items-center justify-center gap-1.5 aspect-square rounded-card border border-dashed border-gold/30 bg-gold/[0.03] hover:bg-gold/[0.06] transition-colors cursor-pointer"
        >
          <Diamond className="w-5 h-5 text-gold" />
          <span className="text-[11px] font-medium text-gold text-center leading-tight px-1">
            Create Preset
          </span>
        </button>

        {/* Preset cards */}
        {filtered.map((preset) => (
          <button
            key={preset.id}
            onClick={() => onSelect(preset)}
            className="group flex flex-col items-center justify-center gap-1.5 aspect-square rounded-card border border-white/[0.06] hover:border-gold/40 hover:shadow-[0_0_12px_rgba(212,168,83,0.1)] transition-all duration-200"
            style={{ backgroundColor: preset.thumbnailColor }}
          >
            <span className="text-xs font-medium text-text-primary group-hover:text-gold transition-colors text-center px-2">
              {preset.name}
            </span>
          </button>
        ))}
      </div>

      {/* Premium toast */}
      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-button bg-surface border border-gold/20 text-sm text-gold shadow-lg animate-fade-in">
          Premium feature — upgrade to unlock
        </div>
      )}
    </div>
  );
}
