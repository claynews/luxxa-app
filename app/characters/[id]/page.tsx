"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { MessageCircle, Wand2, ArrowLeft, ImageIcon } from "lucide-react";
import { getCharacter as getOfficialChar } from "@/lib/characters";
import { getCustomCharacter } from "@/lib/data/custom-characters";

function deduplicateTags(character: NonNullable<ReturnType<typeof getOfficialChar>>): string[] {
  const raw = [
    ...character.tags,
    character.bodyType,
    character.ethnicity,
    character.hairColor,
  ];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const tag of raw) {
    const key = tag.toLowerCase().trim();
    if (key && !seen.has(key)) {
      seen.add(key);
      result.push(tag.charAt(0).toUpperCase() + tag.slice(1).toLowerCase());
    }
  }
  return result;
}

export default function CharacterProfilePage() {
  const params = useParams();
  const id = params.id as string;
  const character = getOfficialChar(id) ?? getCustomCharacter(id);

  const tags = useMemo(
    () => (character ? deduplicateTags(character) : []),
    [character]
  );

  if (!character) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl font-bold text-text-primary">404</h1>
        <p className="mt-2 text-text-muted">Character not found.</p>
        <Link href="/" className="mt-6 px-5 py-2.5 text-sm font-medium rounded-button bg-surface border border-white/[0.06] text-text-primary hover:border-gold/30 transition-colors">
          Back to Explore
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Immersive hero — full-bleed avatar with gradient */}
      <div className="relative h-[55vh] min-h-[400px] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={character.avatarUrl}
          alt={character.name}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        {/* Back button */}
        <Link
          href="/"
          className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-2 rounded-button bg-black/40 backdrop-blur-sm text-sm text-white/80 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>

        {/* Name + tagline overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-6 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold font-display text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
              {character.name}, {character.age}
            </h1>
            <p className="mt-1 text-sm text-white/70 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
              {character.personality}
            </p>
          </div>
        </div>
      </div>

      {/* Content below hero */}
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        {/* Tags — deduplicated */}
        <div className="flex flex-wrap gap-2 mt-5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium rounded-full border border-white/[0.08] text-text-muted bg-surface capitalize"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Scenario */}
        <div className="mt-6 rounded-card bg-surface border border-white/[0.06] p-5">
          <h2 className="text-base font-semibold font-display mb-2">Scenario</h2>
          <p className="text-sm text-text-muted leading-relaxed">{character.scenario}</p>
        </div>

        {/* Details */}
        <div className="mt-4 rounded-card bg-surface border border-white/[0.06] p-5">
          <h2 className="text-base font-semibold font-display mb-3">Details</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <Detail label="Ethnicity" value={character.ethnicity} />
            <Detail label="Body Type" value={character.bodyType} />
            <Detail label="Height" value={character.height} />
            <Detail label="Hair" value={`${character.hairColor}, ${character.hairStyle}`} />
            <Detail label="Eyes" value={character.eyeColor} />
            <Detail label="Skin" value={character.skinTone} />
          </div>
        </div>

        {/* Gallery */}
        <div className="mt-4 rounded-card bg-surface border border-white/[0.06] p-5">
          <h2 className="text-base font-semibold font-display mb-3">Gallery</h2>
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="w-12 h-12 rounded-full bg-background border border-white/[0.06] flex items-center justify-center mb-3">
              <ImageIcon className="w-5 h-5 text-text-muted" />
            </div>
            <p className="text-sm text-text-muted">No images generated yet.</p>
            <Link
              href={`/generate?character=${character.id}`}
              className="mt-3 text-sm text-gold hover:text-gold-hover transition-colors"
            >
              Generate your first image
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:left-60 bg-background/90 backdrop-blur-md border-t border-white/[0.06] px-4 py-3">
        <div className="max-w-3xl mx-auto flex gap-3">
          <Link
            href={`/generate?character=${character.id}`}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-button border border-white/[0.12] text-text-primary hover:border-gold/40 font-medium text-sm transition-colors"
          >
            <Wand2 className="w-4 h-4" />
            Generate
          </Link>
          <Link
            href={`/chat/${character.id}`}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-button bg-rose hover:bg-rose-hover text-white font-medium text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Chat with {character.name}
          </Link>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] text-text-muted uppercase tracking-wider mb-0.5">{label}</p>
      <p className="text-sm text-text-primary capitalize">{value}</p>
    </div>
  );
}
