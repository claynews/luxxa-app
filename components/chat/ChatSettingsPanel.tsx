"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  Heart,
  Phone,
  Plus,
  ChevronDown,
  Crown,
  Users,
  Pen,
  AudioLines,
  UserCircle,
  Brain,
} from "lucide-react";
import type { SeedCharacter } from "@/lib/data/seed-characters";

interface ChatSettingsPanelProps {
  character: SeedCharacter;
  onClose: () => void;
}

const settingsSections = [
  { label: "Members", icon: Users },
  { label: "Writing Style", icon: Pen },
  { label: "Voice", icon: AudioLines },
  { label: "Persona", icon: UserCircle },
  { label: "Memory", icon: Brain },
];

export default function ChatSettingsPanel({
  character,
  onClose,
}: ChatSettingsPanelProps) {
  return (
    <div className="hidden lg:flex flex-col w-80 flex-shrink-0 border-l border-white/[0.06] bg-surface/50 backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 h-14 border-b border-white/[0.06]">
        <h2 className="text-sm font-semibold text-text-primary">Settings</h2>
        <button
          onClick={onClose}
          className="p-1.5 rounded-button text-text-muted hover:text-text-primary transition-colors"
        >
          <X className="w-4.5 h-4.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Character card */}
        <div className="p-4">
          <div className="relative aspect-[3/4] w-full rounded-card overflow-hidden border border-white/[0.06]">
            <Image
              src={character.imageUrl}
              alt={character.name}
              fill
              className="object-cover"
              sizes="320px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <h3 className="font-display text-lg font-semibold text-white">
                {character.name}, {character.age}
              </h3>
              <p className="text-xs text-white/70 mt-0.5">{character.tagline}</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-3 flex gap-2">
            <Link
              href={`/profile/${character.id}`}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-button border border-rose text-rose text-xs font-medium hover:bg-rose/10 transition-colors"
            >
              View Media
            </Link>
            <button
              disabled
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-button border border-white/[0.06] text-text-muted text-xs font-medium opacity-50 cursor-not-allowed"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Me
            </button>
          </div>

          <button className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 rounded-button border border-white/[0.06] text-text-muted text-xs font-medium hover:text-text-primary hover:border-white/[0.12] transition-colors">
            <Plus className="w-3.5 h-3.5" />
            New Chat
          </button>

          {/* Stats row */}
          <div className="mt-3 flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5 text-xs text-text-muted">
              <Heart className="w-3.5 h-3.5 text-rose" />
              <span>{formatNumber(character.totalChats)}</span>
            </div>
            <span className="text-xs text-text-muted">
              by <span className="text-gold">@luxxa</span>
            </span>
          </div>
        </div>

        {/* Settings sections */}
        <div className="border-t border-white/[0.06]">
          {settingsSections.map((section) => (
            <SettingsAccordion
              key={section.label}
              label={section.label}
              icon={<section.icon className="w-4 h-4" />}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsAccordion({
  label,
  icon,
}: {
  label: string;
  icon: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/[0.06]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-sm text-text-muted hover:text-text-primary transition-colors"
      >
        {icon}
        <span className="flex-1 text-left font-medium">{label}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div className="px-4 pb-3">
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-button bg-gold/5 border border-gold/10">
            <Crown className="w-3.5 h-3.5 text-gold flex-shrink-0" />
            <span className="text-xs text-text-muted">
              Premium feature — upgrade to unlock
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function formatNumber(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return n.toString();
}
