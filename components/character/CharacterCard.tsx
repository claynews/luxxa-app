"use client";

import Image from "next/image";
import Link from "next/link";
import type { SeedCharacter } from "@/lib/data/seed-characters";

interface CharacterCardProps {
  character: SeedCharacter;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Link
      href={`/profile/${character.id}`}
      className="group relative block overflow-hidden rounded-card border border-white/[0.06] transition-all duration-200 ease-out hover:scale-[1.02] hover:border-gold/40 hover:shadow-[0_0_20px_rgba(212,168,83,0.15)]"
    >
      {/* Media container — 2:3 aspect ratio */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-surface">
        {character.mediaType === "video" && character.videoUrl ? (
          <video
            src={character.videoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          />
        ) : (
          <Image
            src={character.imageUrl}
            alt={character.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          />
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Warm overlay on hover */}
        <div className="absolute inset-0 bg-gold/0 transition-colors duration-200 group-hover:bg-gold/[0.04]" />

        {/* Name + age overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="font-display text-lg font-semibold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {character.name}, {character.age}
          </h3>
          <p className="mt-0.5 text-xs text-white/70 line-clamp-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
            {character.tagline}
          </p>
        </div>
      </div>
    </Link>
  );
}
