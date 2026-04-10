"use client";

import { Coins, Crown } from "lucide-react";
import Link from "next/link";

export default function CoinBalanceBar() {
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-surface/40 backdrop-blur-sm border-b border-white/[0.06]">
      <div className="flex items-center gap-2">
        <Coins className="w-4 h-4 text-gold" />
        <span className="text-xs font-medium text-text-primary">
          34 LuxxaCoins left
        </span>
      </div>
      <Link
        href="/wallet"
        className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose hover:bg-rose-hover text-white text-[11px] font-semibold transition-colors"
      >
        <Crown className="w-3 h-3" />
        Upgrade
      </Link>
    </div>
  );
}
