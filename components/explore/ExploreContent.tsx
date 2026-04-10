"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { seedCharacters } from "@/lib/data/seed-characters";
import CharacterCard from "@/components/character/CharacterCard";
import FilterTabs from "@/components/explore/FilterTabs";
import FilterDropdowns from "@/components/explore/FilterDropdowns";

const CATEGORIES = [
  "All",
  "Trending",
  "New",
  "Realistic",
  "Anime",
  "Group Chats",
  "Girlfriend",
  "MILF",
  "Fantasy",
  "Athletic",
  "Romantic",
  "Dominant",
  "Submissive",
  "College Student",
];

export default function ExploreContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") ?? "";

  const [activeTab, setActiveTab] = useState("All");
  const [gender, setGender] = useState("all");
  const [style, setStyle] = useState("any");

  const filteredCharacters = useMemo(() => {
    return seedCharacters.filter((char) => {
      // Search query filter — matches name, tagline, and tags
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesName = char.name.toLowerCase().includes(q);
        const matchesTagline = char.tagline.toLowerCase().includes(q);
        const matchesTag = char.tags.some((t) =>
          t.toLowerCase().includes(q)
        );
        if (!matchesName && !matchesTagline && !matchesTag) return false;
      }

      // Tab filter
      if (activeTab !== "All") {
        const tabLower = activeTab.toLowerCase();

        if (tabLower === "trending" || tabLower === "new") {
          // These meta-tabs show everything for now
        } else if (tabLower === "realistic" || tabLower === "anime") {
          if (char.style !== tabLower) return false;
        } else {
          const hasTag = char.tags.some(
            (tag) => tag.toLowerCase() === tabLower
          );
          if (!hasTag) return false;
        }
      }

      // Gender filter
      if (gender !== "all" && char.gender !== gender) return false;

      // Style filter
      if (style !== "any" && char.style !== style) return false;

      return true;
    });
  }, [activeTab, gender, style, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Explore</h1>
        <p className="mt-1 text-sm text-text-muted">
          Discover AI companions, templates, and creators.
        </p>
      </div>

      {/* Filter tabs */}
      <FilterTabs
        categories={CATEGORIES}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Dropdowns + result count */}
      <div className="mt-4 flex items-center justify-between gap-4 flex-wrap">
        <FilterDropdowns
          gender={gender}
          style={style}
          onGenderChange={setGender}
          onStyleChange={setStyle}
        />
        <span className="text-sm text-text-muted">
          {filteredCharacters.length} character
          {filteredCharacters.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Active search indicator */}
      {searchQuery && (
        <div className="mt-3 text-sm text-text-muted">
          Showing results for{" "}
          <span className="text-gold font-medium">
            &ldquo;{searchQuery}&rdquo;
          </span>
        </div>
      )}

      {/* Character grid */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredCharacters.map((char) => (
          <CharacterCard key={char.id} character={char} />
        ))}
      </div>

      {/* Empty state */}
      {filteredCharacters.length === 0 && (
        <div className="mt-16 text-center">
          <p className="text-text-muted text-lg">
            No characters match these filters.
          </p>
          <button
            onClick={() => {
              setActiveTab("All");
              setGender("all");
              setStyle("any");
            }}
            className="mt-3 text-sm text-gold hover:text-gold-hover transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
