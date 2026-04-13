"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Clock, X } from "lucide-react";

interface Props {
  title: string;
  message: string;
  onClose: () => void;
}

function getTimeToMidnight(): string {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight.getTime() - now.getTime();
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export default function DailyLimitModal({ title, message, onClose }: Props) {
  const [countdown, setCountdown] = useState(getTimeToMidnight());

  useEffect(() => {
    const i = setInterval(() => setCountdown(getTimeToMidnight()), 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="relative bg-surface border border-white/[0.06] rounded-2xl p-6 max-w-sm w-full mx-4 text-center animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 p-1.5 text-text-muted hover:text-text-primary"><X className="w-4 h-4" /></button>
        <Clock className="w-10 h-10 text-rose mx-auto mb-3" />
        <h3 className="text-lg font-display text-text-primary mb-1">{title}</h3>
        <p className="text-sm text-text-muted mb-3">{message}</p>
        <p className="text-xs text-text-muted mb-5">Resets in <span className="text-gold font-mono">{countdown}</span></p>
        <div className="space-y-2">
          <Link href="/pricing" onClick={onClose} className="block w-full py-2.5 rounded-button bg-rose hover:bg-rose-hover text-white font-medium text-sm transition-colors text-center">Subscribe for Unlimited</Link>
          <Link href="/pricing" onClick={onClose} className="block w-full py-2.5 rounded-button border border-white/[0.06] text-text-muted text-sm hover:text-text-primary transition-colors text-center">Buy Coins</Link>
        </div>
      </div>
    </div>
  );
}
