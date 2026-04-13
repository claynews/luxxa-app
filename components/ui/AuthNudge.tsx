"use client";
import { useState } from "react";
import Link from "next/link";
import { Sparkles, X } from "lucide-react";

interface Props {
  message: string;
  storageKey: string;
}

export default function AuthNudge({ message, storageKey }: Props) {
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem(storageKey) === "1";
  });

  if (dismissed) return null;

  return (
    <div className="flex items-center gap-3 p-3 rounded-card bg-surface border-l-4 border-l-gold border border-white/[0.06] animate-fade-in">
      <Sparkles className="w-4 h-4 text-gold flex-shrink-0" />
      <p className="text-xs text-text-muted flex-1">{message}</p>
      <Link href="/auth" className="px-3 py-1 rounded-button bg-rose hover:bg-rose-hover text-white text-[11px] font-medium transition-colors flex-shrink-0">
        Sign In →
      </Link>
      <button onClick={() => { setDismissed(true); sessionStorage.setItem(storageKey, "1"); }} className="p-0.5 text-text-muted hover:text-text-primary flex-shrink-0">
        <X className="w-3 h-3" />
      </button>
    </div>
  );
}
