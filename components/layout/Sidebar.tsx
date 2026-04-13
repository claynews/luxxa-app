"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkles, Compass, MessageCircle, Wand2, Bot, Rss, Users, Crown,
  User, HelpCircle, ChevronUp, DollarSign, Gift, ExternalLink,
} from "lucide-react";

const mainNav = [
  { label: "Create", href: "/create", icon: Sparkles },
];

const sectionNav = [
  { label: "Explore", href: "/", icon: Compass },
  { label: "Chats", href: "/chat", icon: MessageCircle },
  { label: "Generate", href: "/generate", icon: Wand2 },
  { label: "My AI", href: "/my-ai", icon: Bot },
  { label: "Feed", href: "/feed", icon: Rss },
  { label: "Community", href: "/community", icon: Users },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <aside className="hidden md:flex fixed left-0 top-16 bottom-0 z-40 w-60 flex-col bg-surface border-r border-white/[0.06]">
      <nav className="flex-1 flex flex-col px-3 py-4 overflow-y-auto">
        {mainNav.map((item) => (
          <Link key={item.label} href={item.href}
            className="flex items-center gap-3 px-3 py-2.5 mb-1 rounded-button text-sm font-medium text-text-primary hover:bg-white/[0.04] transition-colors">
            <item.icon className="w-4.5 h-4.5 text-gold" />{item.label}
          </Link>
        ))}

        <div className="my-3 border-t border-white/[0.06]" />

        {sectionNav.map((item) => {
          const active = isActive(item.href);
          return (
            <Link key={item.label} href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 mb-0.5 rounded-button text-sm font-medium transition-colors ${active ? "bg-white/[0.06] text-gold" : "text-text-muted hover:text-text-primary hover:bg-white/[0.04]"}`}>
              <item.icon className={`w-4.5 h-4.5 ${active ? "text-gold" : ""}`} />{item.label}
            </Link>
          );
        })}

        <div className="my-3 border-t border-white/[0.06]" />

        {/* Upgrade CTA */}
        <Link href="/pricing" className="flex items-center gap-3 px-3 py-3 rounded-button bg-rose/10 border border-rose/20 text-rose hover:bg-rose/15 transition-colors">
          <Crown className="w-4.5 h-4.5" />
          <div>
            <span className="text-sm font-semibold">Upgrade</span>
            <p className="text-[10px] text-rose/70 mt-0.5">Unlock all features</p>
          </div>
        </Link>

        <div className="flex-1" />

        {/* Bottom nav */}
        <div className="mt-4 border-t border-white/[0.06] pt-3">
          <Link href="/profile" className="flex items-center gap-3 px-3 py-2 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
            <User className="w-4 h-4" />Profile
          </Link>
          <Link href="/support" className="flex items-center gap-3 px-3 py-2 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
            <HelpCircle className="w-4 h-4" />Support
          </Link>

          {/* More dropdown toggle */}
          <button onClick={() => setMoreOpen(!moreOpen)}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
            <ChevronUp className={`w-4 h-4 transition-transform duration-200 ${moreOpen ? "" : "rotate-180"}`} />
            More
          </button>

          {/* Expanded items */}
          {moreOpen && (
            <div className="ml-2 pl-4 border-l border-white/[0.04] space-y-0.5 animate-fade-in">
              <Link href="/affiliate" className="flex items-center gap-3 px-3 py-2 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
                <DollarSign className="w-3.5 h-3.5" />Affiliate
              </Link>
              <Link href="/profile" className="flex items-center gap-3 px-3 py-2 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
                <Gift className="w-3.5 h-3.5" />Referral
              </Link>
              <a href="https://twitter.com/luxxa_ai" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 px-3 py-2 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
                <ExternalLink className="w-3.5 h-3.5" />Twitter
              </a>
              <a href="https://reddit.com/r/luxxa" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 px-3 py-2 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
                <ExternalLink className="w-3.5 h-3.5" />Reddit
              </a>
            </div>
          )}

          {/* Discord */}
          <a href="#" title="Discord coming soon"
            className="flex items-center gap-3 px-3 py-2 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
            Discord
          </a>

          {/* Terms — always visible at bottom */}
          <div className="mt-2 pt-2 border-t border-white/[0.04]">
            <Link href="/legal" className="block px-3 py-1.5 text-[11px] text-text-muted/50 hover:text-text-muted uppercase tracking-wider transition-colors">
              Terms & Policies
            </Link>
          </div>
        </div>
      </nav>
    </aside>
  );
}
