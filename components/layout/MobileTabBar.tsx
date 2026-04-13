"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, MessageCircle, Sparkles, Image as ImageIcon, Bot } from "lucide-react";

const EXCLUDED_PATHS = ["/auth", "/affiliate"];

export default function MobileTabBar() {
  const pathname = usePathname();

  if (EXCLUDED_PATHS.some((p) => pathname.startsWith(p))) return null;

  const isActive = (href: string, prefix?: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(prefix ?? href);
  };

  const exploreActive = isActive("/");
  const chatActive = isActive("/chat");
  const createActive = isActive("/create");
  const generateActive = isActive("/generate");
  const myAiActive = isActive("/my-ai");

  const base = "flex flex-col items-center justify-center gap-0.5 w-1/5 h-16 transition-colors duration-200";
  const activeColor = "text-rose";
  const inactiveColor = "text-text-muted";

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-surface/90 backdrop-blur-lg border-t border-white/[0.06] pb-[env(safe-area-inset-bottom,8px)]">
      <div className="flex items-center justify-around h-16">
        {/* Explore */}
        <Link href="/" className={`${base} ${exploreActive ? activeColor : inactiveColor}`}>
          <Compass className="w-[22px] h-[22px]" />
          <span className="text-[10px] font-medium font-sans">Explore</span>
        </Link>

        {/* Chat */}
        <Link href="/chat" className={`${base} ${chatActive ? activeColor : inactiveColor}`}>
          <span className="relative">
            <MessageCircle className="w-[22px] h-[22px]" />
            {/* Hardcoded unread dot */}
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
          </span>
          <span className="text-[10px] font-medium font-sans">Chat</span>
        </Link>

        {/* Create — elevated FAB */}
        <Link href="/create" className={`${base} -mt-4`}>
          <span
            className={`w-12 h-12 rounded-full bg-rose flex items-center justify-center shadow-lg shadow-rose/30 transition-all duration-200 ${
              createActive ? "ring-2 ring-gold" : ""
            }`}
          >
            <Sparkles className="w-6 h-6 text-white" />
          </span>
        </Link>

        {/* Generate */}
        <Link href="/generate" className={`${base} ${generateActive ? activeColor : inactiveColor}`}>
          <ImageIcon className="w-[22px] h-[22px]" />
          <span className="text-[10px] font-medium font-sans">Generate</span>
        </Link>

        {/* My AI */}
        <Link href="/my-ai" className={`${base} ${myAiActive ? activeColor : inactiveColor}`}>
          <Bot className="w-[22px] h-[22px]" />
          <span className="text-[10px] font-medium font-sans">My AI</span>
        </Link>
      </div>
    </nav>
  );
}
