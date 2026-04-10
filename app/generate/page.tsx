"use client";

import { useState } from "react";
import Image from "next/image";
import {
  UserRound,
  Accessibility,
  Mountain,
  Shirt,
  Diamond,
  Settings2,
  Sparkles,
  Coins,
  ImageIcon,
  Video,
  SlidersHorizontal,
  ArrowDownUp,
} from "lucide-react";
import BottomSheet from "@/components/ui/BottomSheet";
import CharacterSelector from "@/components/generate/CharacterSelector";
import PresetSelector from "@/components/generate/PresetSelector";
import {
  posePresets,
  backgroundPresets,
  outfitPresets,
} from "@/lib/data/seed-presets";
import type { SeedCharacter } from "@/lib/data/seed-characters";
import type { Preset } from "@/lib/data/seed-presets";

type SheetType = "character" | "pose" | "background" | "outfit" | null;

export default function GeneratePage() {
  const [activeTab, setActiveTab] = useState<"image" | "video">("image");
  const [openSheet, setOpenSheet] = useState<SheetType>(null);

  // Selections (ITEM 11 — state persists across sheet opens)
  const [selectedCharacter, setSelectedCharacter] =
    useState<SeedCharacter | null>(null);
  const [selectedPose, setSelectedPose] = useState<Preset | null>(null);
  const [selectedBackground, setSelectedBackground] = useState<Preset | null>(
    null
  );
  const [selectedOutfit, setSelectedOutfit] = useState<Preset | null>(null);

  // Generate state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const hasCharacter = selectedCharacter !== null;

  function handleGenerate() {
    if (!hasCharacter) return;
    setIsGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerated(true);
    }, 3000);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Header row: tabs + mode */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex rounded-button border border-white/[0.06] overflow-hidden">
          <button
            onClick={() => setActiveTab("image")}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors ${
              activeTab === "image"
                ? "bg-rose text-white"
                : "bg-surface text-text-muted hover:text-text-primary"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            Image
          </button>
          <button
            onClick={() => setActiveTab("video")}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors ${
              activeTab === "video"
                ? "bg-rose text-white"
                : "bg-surface text-text-muted hover:text-text-primary"
            }`}
          >
            <Video className="w-4 h-4" />
            Video
          </button>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 rounded-button bg-surface border border-white/[0.06] text-sm text-text-muted hover:text-text-primary transition-colors">
          <Sparkles className="w-4 h-4 text-gold" />
          Mode: Presets
        </button>
      </div>

      {activeTab === "video" ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <Video className="w-12 h-12 text-text-muted mb-4" />
          <h2 className="text-xl font-semibold text-text-primary">
            Video Generation
          </h2>
          <p className="mt-2 text-sm text-text-muted">
            Coming in Phase 4 — WAN 2.2 on RunPod via ComfyUI.
          </p>
        </div>
      ) : (
        <>
          {/* 2x2 Selection grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {/* Select Character — required */}
            <SelectionCard
              label="Select Character"
              required
              icon={<UserRound className="w-6 h-6" />}
              selected={
                selectedCharacter
                  ? {
                      name: selectedCharacter.name,
                      imageUrl: selectedCharacter.imageUrl,
                    }
                  : null
              }
              onClick={() => setOpenSheet("character")}
              accentBorder
            />

            {/* Pose — optional */}
            <SelectionCard
              label="Pose"
              icon={<Accessibility className="w-6 h-6" />}
              selected={
                selectedPose
                  ? { name: selectedPose.name, color: selectedPose.thumbnailColor }
                  : null
              }
              onClick={() => setOpenSheet("pose")}
            />

            {/* Background — optional */}
            <SelectionCard
              label="Background"
              icon={<Mountain className="w-6 h-6" />}
              selected={
                selectedBackground
                  ? {
                      name: selectedBackground.name,
                      color: selectedBackground.thumbnailColor,
                    }
                  : null
              }
              onClick={() => setOpenSheet("background")}
            />

            {/* Outfit — optional */}
            <SelectionCard
              label="Outfit"
              icon={<Shirt className="w-6 h-6" />}
              selected={
                selectedOutfit
                  ? {
                      name: selectedOutfit.name,
                      color: selectedOutfit.thumbnailColor,
                    }
                  : null
              }
              onClick={() => setOpenSheet("outfit")}
            />
          </div>

          {/* Custom Prompt — premium */}
          <button
            disabled
            className="w-full flex items-center gap-3 px-4 py-4 mb-4 rounded-card border border-dashed border-gold/20 bg-gold/[0.02] opacity-60 cursor-not-allowed"
          >
            <Diamond className="w-5 h-5 text-gold flex-shrink-0" />
            <div className="text-left">
              <span className="text-sm font-medium text-gold">
                Custom Prompt
              </span>
              <p className="text-[11px] text-text-muted mt-0.5">
                Premium — write your own generation prompt
              </p>
            </div>
          </button>

          {/* Advanced */}
          <div className="flex items-center gap-2 px-4 py-3 mb-6 rounded-card bg-surface border border-white/[0.06]">
            <Settings2 className="w-4 h-4 text-text-muted" />
            <span className="text-sm text-text-muted">Advanced</span>
            <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-rose/10 text-rose font-medium">
              new model
            </span>
          </div>

          {/* Selection summary */}
          {hasCharacter && (
            <div className="mb-4 px-4 py-3 rounded-card bg-surface/50 border border-white/[0.06]">
              <p className="text-xs text-text-muted mb-1.5">
                Generation settings:
              </p>
              <div className="flex flex-wrap gap-2">
                <SummaryChip
                  label={selectedCharacter.name}
                  onClear={() => setSelectedCharacter(null)}
                />
                {selectedPose && (
                  <SummaryChip
                    label={selectedPose.name}
                    onClear={() => setSelectedPose(null)}
                  />
                )}
                {selectedBackground && (
                  <SummaryChip
                    label={selectedBackground.name}
                    onClear={() => setSelectedBackground(null)}
                  />
                )}
                {selectedOutfit && (
                  <SummaryChip
                    label={selectedOutfit.name}
                    onClear={() => setSelectedOutfit(null)}
                  />
                )}
              </div>
            </div>
          )}

          {/* Generate button */}
          <button
            onClick={handleGenerate}
            disabled={!hasCharacter || isGenerating}
            className={`w-full flex items-center justify-center gap-2.5 py-3.5 rounded-button font-semibold text-sm transition-all duration-200 ${
              hasCharacter
                ? "bg-gold hover:bg-gold-hover text-black shadow-[0_0_20px_rgba(212,168,83,0.2)]"
                : "bg-surface border border-white/[0.06] text-text-muted cursor-not-allowed"
            }`}
          >
            <Coins className="w-4.5 h-4.5" />
            {isGenerating ? "Generating..." : "Generate — 10 LuxxaCoins"}
          </button>

          {/* Result area */}
          {isGenerating && (
            <div className="mt-6 aspect-[3/4] max-w-sm mx-auto rounded-card bg-surface border border-white/[0.06] overflow-hidden">
              <div className="w-full h-full animate-shimmer bg-gradient-to-r from-surface via-white/[0.04] to-surface bg-[length:200%_100%]" />
            </div>
          )}

          {generated && !isGenerating && (
            <div className="mt-6 max-w-sm mx-auto">
              <div className="aspect-[3/4] rounded-card bg-surface border border-gold/30 shadow-[0_0_20px_rgba(212,168,83,0.15)] flex flex-col items-center justify-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center">
                  <ImageIcon className="w-7 h-7 text-gold" />
                </div>
                <p className="text-sm font-medium text-text-primary">
                  Image generated!
                </p>
                <p className="text-xs text-text-muted">
                  RunPod integration coming in Phase 3
                </p>
              </div>
            </div>
          )}

          {/* Bottom tab bar: Images | Videos | Liked */}
          <div className="mt-8 flex items-center border-t border-white/[0.06] pt-4">
            <div className="flex gap-1">
              {["Images", "Videos", "Liked"].map((tab, i) => (
                <button
                  key={tab}
                  className={`px-4 py-2 text-sm font-medium rounded-button transition-colors ${
                    i === 0
                      ? "bg-white/[0.06] text-gold"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="ml-auto flex gap-2">
              <button className="p-2 rounded-button text-text-muted hover:text-text-primary transition-colors">
                <SlidersHorizontal className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-button text-text-muted hover:text-text-primary transition-colors">
                <ArrowDownUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Bottom sheets */}
      <BottomSheet
        title="Select Character"
        open={openSheet === "character"}
        onClose={() => setOpenSheet(null)}
      >
        <CharacterSelector
          onSelect={(char) => {
            setSelectedCharacter(char);
            setOpenSheet(null);
          }}
        />
      </BottomSheet>

      <BottomSheet
        title="Select Pose"
        open={openSheet === "pose"}
        onClose={() => setOpenSheet(null)}
      >
        <PresetSelector
          presets={posePresets}
          onSelect={(p) => {
            setSelectedPose(p);
            setOpenSheet(null);
          }}
        />
      </BottomSheet>

      <BottomSheet
        title="Select Background"
        open={openSheet === "background"}
        onClose={() => setOpenSheet(null)}
      >
        <PresetSelector
          presets={backgroundPresets}
          onSelect={(p) => {
            setSelectedBackground(p);
            setOpenSheet(null);
          }}
        />
      </BottomSheet>

      <BottomSheet
        title="Select Outfit"
        open={openSheet === "outfit"}
        onClose={() => setOpenSheet(null)}
      >
        <PresetSelector
          presets={outfitPresets}
          onSelect={(p) => {
            setSelectedOutfit(p);
            setOpenSheet(null);
          }}
        />
      </BottomSheet>
    </div>
  );
}

/* ─── Sub-components ─── */

function SelectionCard({
  label,
  icon,
  selected,
  onClick,
  required,
  accentBorder,
}: {
  label: string;
  icon: React.ReactNode;
  selected: {
    name: string;
    imageUrl?: string;
    color?: string;
  } | null;
  onClick: () => void;
  required?: boolean;
  accentBorder?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center gap-2 aspect-square rounded-card transition-all duration-200 ${
        selected
          ? "border-2 border-gold bg-gold/[0.05] shadow-[0_0_12px_rgba(212,168,83,0.15)]"
          : accentBorder
            ? "border-2 border-rose/50 bg-surface hover:border-rose"
            : "border border-dashed border-white/[0.12] bg-surface hover:border-white/[0.25]"
      }`}
    >
      {selected?.imageUrl ? (
        <>
          <div className="absolute inset-0 rounded-card overflow-hidden">
            <Image
              src={selected.imageUrl}
              alt={selected.name}
              fill
              className="object-cover opacity-40"
              sizes="200px"
            />
          </div>
          <span className="relative z-10 text-sm font-semibold text-gold">
            {selected.name}
          </span>
        </>
      ) : selected?.color ? (
        <>
          <div
            className="absolute inset-0 rounded-card opacity-30"
            style={{ backgroundColor: selected.color }}
          />
          <span className="relative z-10 text-sm font-semibold text-gold">
            {selected.name}
          </span>
        </>
      ) : (
        <>
          <span className="text-text-muted">{icon}</span>
          <span className="text-xs font-medium text-text-muted">{label}</span>
          {required && (
            <span className="text-[10px] text-rose font-medium">Required</span>
          )}
        </>
      )}
    </button>
  );
}

function SummaryChip({
  label,
  onClear,
}: {
  label: string;
  onClear: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs font-medium text-gold">
      {label}
      <button
        onClick={onClear}
        className="hover:text-gold-hover transition-colors"
      >
        ×
      </button>
    </span>
  );
}
