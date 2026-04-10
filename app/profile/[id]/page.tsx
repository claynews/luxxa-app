"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  MessageCircle,
  Wand2,
  Heart,
  Star,
  Calendar,
  ImageIcon,
  ArrowLeft,
} from "lucide-react";
import { getCharacterById } from "@/lib/data/seed-characters";

type Tab = "gallery" | "about";

export default function ProfilePage() {
  const params = useParams();
  const id = params.id as string;
  const character = getCharacterById(id);
  const [activeTab, setActiveTab] = useState<Tab>("gallery");

  if (!character) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl font-bold text-text-primary">404</h1>
        <p className="mt-2 text-text-muted">Character not found.</p>
        <Link
          href="/"
          className="mt-6 px-5 py-2.5 text-sm font-medium rounded-button bg-surface border border-white/[0.06] text-text-primary hover:border-gold/30 transition-colors"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero section */}
      <div className="relative h-[45vh] min-h-[320px] w-full overflow-hidden">
        {/* Blurred background */}
        <Image
          src={character.imageUrl}
          alt=""
          fill
          className="object-cover scale-110 blur-2xl brightness-50"
          priority
        />

        {/* Main cover image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-full w-full max-w-2xl">
            <Image
              src={character.imageUrl}
              alt={character.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 672px"
            />
          </div>
        </div>

        {/* Gradient fade to background */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

        {/* Back button */}
        <Link
          href="/"
          className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-2 rounded-button bg-black/40 backdrop-blur-sm text-sm text-white/80 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
      </div>

      {/* Character info panel */}
      <div className="relative max-w-3xl mx-auto px-4 -mt-12">
        {/* Avatar */}
        <div className="relative w-20 h-20 rounded-full border-4 border-background overflow-hidden bg-surface">
          <Image
            src={character.imageUrl}
            alt={character.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>

        {/* Name + tagline */}
        <div className="mt-3">
          <h1 className="text-3xl font-bold tracking-tight">
            {character.name}, {character.age}
          </h1>
          <p className="mt-1 text-text-muted">{character.tagline}</p>
        </div>

        {/* Tag pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {character.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium rounded-full border border-white/[0.08] text-text-muted bg-surface"
            >
              {tag}
            </span>
          ))}
          <span className="px-3 py-1 text-xs font-medium rounded-full border border-white/[0.08] text-text-muted bg-surface capitalize">
            {character.style}
          </span>
          <span className="px-3 py-1 text-xs font-medium rounded-full border border-white/[0.08] text-text-muted bg-surface capitalize">
            {character.gender}
          </span>
        </div>

        {/* Action buttons */}
        <div className="mt-6 flex items-center gap-3">
          <Link
            href={`/chat/${character.id}`}
            className="flex items-center gap-2 px-6 py-2.5 rounded-button bg-gold hover:bg-gold-hover text-black font-medium text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Chat
          </Link>
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-button border border-rose text-rose hover:bg-rose/10 font-medium text-sm transition-colors">
            <Wand2 className="w-4 h-4" />
            Generate
          </button>
          <button className="flex items-center justify-center w-10 h-10 rounded-button border border-white/[0.06] text-text-muted hover:text-rose hover:border-rose/30 transition-colors">
            <Heart className="w-4 h-4" />
          </button>
        </div>

        {/* Stats row */}
        <div className="mt-6 flex items-center gap-6 py-4 border-t border-b border-white/[0.06]">
          <StatItem
            icon={<MessageCircle className="w-3.5 h-3.5" />}
            value={formatNumber(character.totalChats)}
            label="Chats"
          />
          <StatItem
            icon={<ImageIcon className="w-3.5 h-3.5" />}
            value={formatNumber(character.totalGenerations)}
            label="Generations"
          />
          <StatItem
            icon={<Star className="w-3.5 h-3.5" />}
            value={character.rating.toFixed(1)}
            label="Rating"
          />
          <StatItem
            icon={<Calendar className="w-3.5 h-3.5" />}
            value={new Date(character.createdAt).toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })}
            label="Created"
          />
        </div>

        {/* Tab bar */}
        <div className="mt-6 flex border-b border-white/[0.06]">
          <TabButton
            label="Gallery"
            active={activeTab === "gallery"}
            onClick={() => setActiveTab("gallery")}
          />
          <TabButton
            label="About"
            active={activeTab === "about"}
            onClick={() => setActiveTab("about")}
          />
        </div>

        {/* Tab content */}
        <div className="mt-6 pb-16">
          {activeTab === "gallery" && <GalleryTab />}
          {activeTab === "about" && <AboutTab character={character} />}
        </div>
      </div>
    </div>
  );
}

/* ─── Sub-components ─── */

function StatItem({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-text-muted">{icon}</span>
      <div>
        <p className="text-sm font-medium text-text-primary">{value}</p>
        <p className="text-[11px] text-text-muted">{label}</p>
      </div>
    </div>
  );
}

function TabButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-3 text-sm font-medium transition-colors relative ${
        active ? "text-gold" : "text-text-muted hover:text-text-primary"
      }`}
    >
      {label}
      {active && (
        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold rounded-full" />
      )}
    </button>
  );
}

function GalleryTab() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-surface border border-white/[0.06] flex items-center justify-center mb-4">
        <ImageIcon className="w-7 h-7 text-text-muted" />
      </div>
      <p className="text-text-muted">No images generated yet.</p>
      <p className="mt-1 text-sm text-text-muted/60">
        Start a chat or generate an image to fill this gallery.
      </p>
    </div>
  );
}

function AboutTab({
  character,
}: {
  character: ReturnType<typeof getCharacterById> & object;
}) {
  return (
    <div className="space-y-8">
      {/* Bio */}
      <section>
        <h3 className="text-lg font-semibold mb-3">Bio</h3>
        <p className="text-sm text-text-muted leading-relaxed">
          {character.bio}
        </p>
      </section>

      {/* Personality */}
      <section>
        <h3 className="text-lg font-semibold mb-3">Personality</h3>
        <div className="flex flex-wrap gap-2">
          {character.personality.map((trait) => (
            <span
              key={trait}
              className="px-3 py-1.5 text-xs font-medium rounded-full bg-rose/10 text-rose border border-rose/20"
            >
              {trait}
            </span>
          ))}
        </div>
      </section>

      {/* Interests */}
      <section>
        <h3 className="text-lg font-semibold mb-3">Interests</h3>
        <div className="flex flex-wrap gap-2">
          {character.interests.map((interest) => (
            <span
              key={interest}
              className="px-3 py-1.5 text-xs font-medium rounded-full bg-gold/10 text-gold border border-gold/20"
            >
              {interest}
            </span>
          ))}
        </div>
      </section>

      {/* Speaking style */}
      <section>
        <h3 className="text-lg font-semibold mb-3">Speaking Style</h3>
        <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-surface border border-white/[0.08] text-text-primary">
          {character.speakingStyle}
        </span>
      </section>

      {/* Tags */}
      <section>
        <h3 className="text-lg font-semibold mb-3">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {character.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs font-medium rounded-full border border-white/[0.08] text-text-muted bg-surface"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ─── Helpers ─── */

function formatNumber(n: number): string {
  if (n >= 1000) {
    return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return n.toString();
}
