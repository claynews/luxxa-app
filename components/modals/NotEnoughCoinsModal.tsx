"use client";

import Link from "next/link";
import { Coins, X } from "lucide-react";

interface Props {
  needed: number;
  current: number;
  onClose: () => void;
}

export default function NotEnoughCoinsModal({ needed, current, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-surface border border-white/[0.06] rounded-2xl p-6 max-w-sm w-full mx-4 text-center animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 p-1.5 text-text-muted hover:text-text-primary"><X className="w-4 h-4" /></button>
        <Coins className="w-12 h-12 text-gold mx-auto mb-4" />
        <h3 className="text-lg font-display text-text-primary mb-2">Not Enough LuxxaCoins</h3>
        <p className="text-sm text-text-muted mb-6">You need {needed} coins but only have {current}</p>
        <div className="space-y-2">
          <Link href="/pricing" onClick={onClose} className="block w-full py-2.5 rounded-button bg-gold hover:bg-gold-hover text-black font-medium text-sm transition-colors text-center">Buy Coins</Link>
          <Link href="/pricing" onClick={onClose} className="block w-full py-2.5 rounded-button border border-white/[0.06] text-text-muted text-sm hover:text-text-primary transition-colors text-center">Claim Daily Coins</Link>
        </div>
      </div>
    </div>
  );
}
