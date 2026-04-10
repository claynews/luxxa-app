"use client";

import { useEffect, useRef } from "react";
import { signOut } from "next-auth/react";
import {
  Users,
  Image,
  Sparkles,
  MessageCircle,
  Wallet,
  Gift,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  { label: "My Companions", href: "/create", icon: Users },
  { label: "My Gallery", href: "/gallery", icon: Image },
  { label: "Create AI", href: "/create", icon: Sparkles },
  { label: "Chat", href: "/chat", icon: MessageCircle },
  { label: "Wallet", href: "/wallet", icon: Wallet },
  { label: "Daily Rewards", href: "/rewards", icon: Gift },
  { label: "Settings", href: "/settings", icon: Settings },
];

interface ProfileDropdownProps {
  onClose: () => void;
}

export default function ProfileDropdown({ onClose }: ProfileDropdownProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="absolute right-0 top-12 w-56 py-2 bg-surface rounded-card border border-white/[0.06] shadow-xl animate-fade-in"
    >
      {menuItems.map((item) => (
        <a
          key={item.label}
          href={item.href}
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2.5 text-sm text-text-primary hover:bg-white/[0.04] transition-colors"
        >
          <item.icon className="w-4 h-4 text-text-muted" />
          {item.label}
        </a>
      ))}

      <div className="my-1 border-t border-white/[0.06]" />

      <button
        onClick={() => signOut()}
        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-rose hover:bg-white/[0.04] transition-colors"
      >
        <LogOut className="w-4 h-4" />
        Sign Out
      </button>
    </div>
  );
}
