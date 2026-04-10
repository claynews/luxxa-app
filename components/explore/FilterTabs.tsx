"use client";

interface FilterTabsProps {
  categories: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function FilterTabs({
  categories,
  activeTab,
  onTabChange,
}: FilterTabsProps) {
  return (
    <div className="relative -mx-4 px-4">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => {
          const isActive = activeTab === category;
          return (
            <button
              key={category}
              onClick={() => onTabChange(category)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ease-out ${
                isActive
                  ? "bg-rose text-white shadow-[0_0_12px_rgba(194,80,106,0.3)]"
                  : "bg-surface text-text-muted border border-white/[0.06] hover:text-text-primary hover:border-white/[0.12]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
