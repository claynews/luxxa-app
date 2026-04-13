"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Coins, X } from "lucide-react";
import { getLastVisitDate, setLastVisitDate, hasClaimedToday } from "@/lib/data/wallet";

export default function DailyLoginToast() {
  const [visible, setVisible] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    const last = getLastVisitDate();
    setLastVisitDate(today);
    if (last === today || hasClaimedToday()) return;
    const t = setTimeout(() => setVisible(true), 2000);
    const autoDismiss = setTimeout(() => setVisible(false), 10000);
    return () => { clearTimeout(t); clearTimeout(autoDismiss); };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-4 right-4 z-[60] w-80 bg-surface border border-white/[0.06] border-l-4 border-l-gold rounded-lg shadow-xl p-4 flex items-start gap-3 animate-fade-in cursor-pointer"
      onClick={() => { router.push("/pricing"); setVisible(false); }}>
      <Coins className="w-6 h-6 text-gold flex-shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-primary font-medium">Welcome back! 🪙</p>
        <p className="text-xs text-text-muted mt-0.5">Claim your daily 50 coins →</p>
      </div>
      <button onClick={(e) => { e.stopPropagation(); setVisible(false); }} className="p-1 text-text-muted hover:text-text-primary"><X className="w-3.5 h-3.5" /></button>
    </div>
  );
}
