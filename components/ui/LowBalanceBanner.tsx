"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { getBalance } from "@/lib/data/wallet";

export default function LowBalanceBanner() {
  const [bal, setBal] = useState(999);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setBal(getBalance());
    setDismissed(sessionStorage.getItem("luxxa-low-bal-dismiss") === "1");
    const i = setInterval(() => setBal(getBalance()), 5000);
    return () => clearInterval(i);
  }, []);

  if (bal >= 20 || (dismissed && bal > 0)) return null;

  if (bal === 0) return (
    <div className="fixed top-16 left-0 right-0 z-40 md:left-60 bg-rose/90 text-white text-xs text-center py-2 px-4 backdrop-blur-sm">
      🪙 You&apos;re out of LuxxaCoins! <Link href="/pricing" className="underline font-medium">Get more →</Link>
    </div>
  );

  return (
    <div className="fixed top-16 left-0 right-0 z-40 md:left-60 bg-gold/20 text-gold text-xs text-center py-2 px-4 backdrop-blur-sm flex items-center justify-center gap-2">
      🪙 Running low on LuxxaCoins! <Link href="/pricing" className="underline font-medium">Top up →</Link>
      <button onClick={() => { setDismissed(true); sessionStorage.setItem("luxxa-low-bal-dismiss", "1"); }} className="ml-2 p-0.5 hover:bg-white/10 rounded"><X className="w-3 h-3" /></button>
    </div>
  );
}
