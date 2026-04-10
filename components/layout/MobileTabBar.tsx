"use client";

import { Compass, Wand2, MessageCircle, Sparkles, MoreHorizontal } from "lucide-react";

const tabs = [
  { label: "Explore", href: "/", icon: Compass },
  { label: "Generate", href: "/generate", icon: Wand2 },
  { label: "Chat", href: "/chat", icon: MessageCircle },
  { label: "My AI", href: "/create", icon: Sparkles },
  { label: "More", href: "/settings", icon: MoreHorizontal },
];

export default function MobileTabBar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background/90 backdrop-blur-md border-t border-white/[0.06]">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map((tab) => (
          <a
            key={tab.label}
            href={tab.href}
            className="flex flex-col items-center gap-1 py-1 px-3 text-text-muted hover:text-gold transition-colors"
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{tab.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
