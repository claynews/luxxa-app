"use client";

import { useState, useEffect, useCallback } from "react";
import { Coins, Check, Sparkles, Lock, Clock } from "lucide-react";
import { useWallet } from "@/lib/hooks/useWallet";
import { useAuth } from "@/lib/auth/AuthContext";
import { sbAddCoins, sbSetPremium, sbMarkFirstPurchase } from "@/lib/data/wallet";
import { COIN_PACKS, PRICE_IDS, FREE_TIER, coinsForPriceId, isSubscriptionPrice } from "@/lib/stripe-config";
import { hasEverPurchased, markFirstPurchase } from "@/lib/data/wallet";

const WHEEL_SEGMENTS = [5, 10, 25, 50, 25, 75, 100, 0] as const;
const SEGMENT_COLORS = [
  "#C2506A", "#D4A853", "#14141F", "#C2506A",
  "#D4A853", "#14141F", "#C2506A", "#8A8692",
];

const FEATURES = [
  "1,000 LuxxaCoins every month",
  "Unlimited AI chat messages",
  "HD image generation",
  "Video generation access",
  "Priority processing queue",
  "Exclusive models & styles",
  "3 daily bonus spins",
  "Early access to new features",
];

function getCountdownTarget(): number {
  const key = "luxxa_urgency_ts";
  const stored = localStorage.getItem(key);
  if (stored) {
    const ts = parseInt(stored, 10);
    if (ts > Date.now()) return ts;
  }
  const target = Date.now() + 24 * 60 * 60 * 1000;
  localStorage.setItem(key, String(target));
  return target;
}

function formatCountdown(ms: number): string {
  if (ms <= 0) return "00:00:00";
  const h = Math.floor(ms / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  const s = Math.floor((ms % 60_000) / 1000);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function PricingPage() {
  const wallet = useWallet();
  const { user } = useAuth();
  const [showCelebration, setShowCelebration] = useState(false);
  const [showCoinRain, setShowCoinRain] = useState(false);
  const [isFirstBuyer, setIsFirstBuyer] = useState(false);
  const [purchaseAmount, setPurchaseAmount] = useState(0);
  const [countdownTimer, setCountdownTimer] = useState("24:00:00");
  const [spinning, setSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<number | null>(null);
  const [spinRotation, setSpinRotation] = useState(0);
  const [loadingCheckout, setLoadingCheckout] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); setIsFirstBuyer(!hasEverPurchased()); }, []);

  // Handle success/canceled URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const success = params.get("success");
    const priceId = params.get("priceId");
    const canceled = params.get("canceled");

    if (success === "true" && priceId) {
      if (isSubscriptionPrice(priceId)) {
        if (user) {
          sbSetPremium(user.id, true);
          sbAddCoins(user.id, FREE_TIER.SUBSCRIPTION_MONTHLY_GRANT, "Subscription activated");
        } else {
          wallet.setPremium(true);
          wallet.addCoins(FREE_TIER.SUBSCRIPTION_MONTHLY_GRANT, "Subscription activated");
        }
        setPurchaseAmount(FREE_TIER.SUBSCRIPTION_MONTHLY_GRANT);
      } else {
        let coins = coinsForPriceId(priceId);
        if (priceId === PRICE_IDS.COINS_1000 && !hasEverPurchased()) {
          coins = 2000;
        }
        if (coins > 0) {
          const reason = coins > coinsForPriceId(priceId) ? "First purchase bonus! 2X coins" : "Coin pack purchase";
          if (user) {
            sbAddCoins(user.id, coins, reason);
          } else {
            wallet.addCoins(coins, reason);
          }
          setPurchaseAmount(coins);
        }
      }
      if (user) sbMarkFirstPurchase(user.id);
      markFirstPurchase();
      setShowCelebration(true);
      setShowCoinRain(true);
      setTimeout(() => setShowCoinRain(false), 4500);
      window.history.replaceState({}, "", "/pricing");
    } else if (canceled === "true") {
      window.history.replaceState({}, "", "/pricing");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Urgency countdown timer
  useEffect(() => {
    const target = getCountdownTarget();
    const tick = () => setCountdownTimer(formatCountdown(target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const handleCheckout = useCallback(async (priceId: string, mode: "subscription" | "payment") => {
    setLoadingCheckout(priceId);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId, mode }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch {
      /* network error — silent */
    } finally {
      setLoadingCheckout(null);
    }
  }, []);

  const handleSpin = useCallback(async () => {
    if (spinning || wallet.spinsRemaining <= 0) return;
    setSpinResult(null);
    setSpinning(true);
    const result = await wallet.spin();
    const segmentAngle = 360 / WHEEL_SEGMENTS.length;
    const idx = result.success ? WHEEL_SEGMENTS.indexOf(result.amount as typeof WHEEL_SEGMENTS[number]) : 7;
    const targetAngle = 360 * 5 + (360 - idx * segmentAngle - segmentAngle / 2);
    setSpinRotation((prev) => prev + targetAngle);
    setTimeout(() => {
      setSpinning(false);
      setSpinResult(result.success ? (result.amount ?? 0) : 0);
    }, 3000);
  }, [spinning, wallet]);

  const handleClaim = useCallback(async () => {
    await wallet.claimDaily();
  }, [wallet]);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F0EDE6]">
      <div className="mx-auto max-w-4xl px-4 py-12 space-y-16">

        {/* SECTION A — Hero */}
        <section className="text-center space-y-4">
          <h1 className="font-serif text-4xl font-bold tracking-tight">
            Upgrade to <span className="text-[#D4A853]">Premium</span>
          </h1>
          <p className="text-[#8A8692] text-lg">Unlock unlimited creative power with LuxxaCoins</p>
          <div className="inline-flex items-center gap-2 rounded-lg bg-[#14141F] border border-white/[0.06] px-5 py-3">
            <Coins className="h-5 w-5 text-[#D4A853]" />
            <span className="text-[#D4A853] font-semibold text-lg">{wallet.balance.toLocaleString()}</span>
            <span className="text-[#8A8692] text-sm">LuxxaCoins</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-[#C2506A] text-sm">
            <Clock className="h-4 w-4" />
            <span>Limited offer ends in <strong>{countdownTimer}</strong></span>
          </div>
        </section>

        {/* SECTION B — Subscription Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Yearly */}
          <div className="relative rounded-xl bg-[#14141F] border border-[#D4A853]/40 p-6 space-y-4 shadow-[0_0_30px_rgba(212,168,83,0.08)]">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#D4A853] px-3 py-0.5 text-xs font-bold text-[#0A0A0F] uppercase">Best Value</span>
              <span className="rounded-full bg-[#C2506A] px-3 py-0.5 text-xs font-bold text-white">75% OFF</span>
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-[#F0EDE6]">$9.99</span>
                <span className="text-[#8A8692] text-sm">/mo</span>
              </div>
              <p className="text-[#8A8692] text-sm line-through">$39.99/mo</p>
              <p className="text-[#8A8692] text-xs mt-1">Billed $119.88/yr</p>
            </div>
            <p className="text-[#C2506A] text-sm font-medium flex items-center gap-1">
              <Sparkles className="h-4 w-4" /> +1,000 bonus coins on signup
            </p>
            <button
              onClick={() => handleCheckout(PRICE_IDS.YEARLY_SUB, "subscription")}
              disabled={loadingCheckout === PRICE_IDS.YEARLY_SUB}
              className="w-full rounded-lg bg-[#C2506A] py-3 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:opacity-50"
            >
              {loadingCheckout === PRICE_IDS.YEARLY_SUB ? "Redirecting..." : "Subscribe Yearly"}
            </button>
          </div>

          {/* Monthly */}
          <div className="rounded-xl bg-[#14141F] border border-white/[0.06] p-6 space-y-4">
            <div>
              <span className="rounded-full bg-[#C2506A] px-3 py-0.5 text-xs font-bold text-white">50% OFF</span>
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-[#F0EDE6]">$19.99</span>
                <span className="text-[#8A8692] text-sm">/mo</span>
              </div>
              <p className="text-[#8A8692] text-sm line-through">$39.99/mo</p>
            </div>
            <div className="h-6" />
            <button
              onClick={() => handleCheckout(PRICE_IDS.MONTHLY_SUB, "subscription")}
              disabled={loadingCheckout === PRICE_IDS.MONTHLY_SUB}
              className="w-full rounded-lg border border-[#D4A853]/40 py-3 text-sm font-semibold text-[#D4A853] transition-all hover:bg-[#D4A853]/10 disabled:opacity-50"
            >
              {loadingCheckout === PRICE_IDS.MONTHLY_SUB ? "Redirecting..." : "Subscribe Monthly"}
            </button>
          </div>
        </section>

        {/* SECTION C — Features */}
        <section className="rounded-xl bg-[#14141F] border border-white/[0.06] p-6 space-y-4">
          <h2 className="font-serif text-xl font-semibold">Everything included</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <Check className="h-4 w-4 text-[#D4A853] mt-0.5 shrink-0" />
                <span className="text-[#F0EDE6]">{f}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 text-[#8A8692] text-xs pt-2 border-t border-white/[0.06]">
            <Lock className="h-3.5 w-3.5" />
            <span>Private & secure &middot; Cancel anytime</span>
          </div>
        </section>

        {/* SECTION D — Coin Packs */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold">Need more coins?</h2>
          {isFirstBuyer && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-rose/20 to-gold/20 border border-gold/30 text-center">
              <p className="text-sm text-gold font-medium">🎉 First-time buyer bonus! Double coins on your first pack!</p>
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(COIN_PACKS as ReadonlyArray<{ id: string; name: string; coins: number; price: number; priceId: string; badge?: string; badgeColor?: string }>).map((pack) => (
              <div key={pack.id} className="relative rounded-xl bg-[#14141F] border border-white/[0.06] p-5 flex items-center gap-4">
                {pack.badge && (
                  <span className={`absolute -top-2.5 right-4 rounded-full px-3 py-0.5 text-xs font-bold ${
                    pack.badgeColor === "rose"
                      ? "bg-[#C2506A] text-white"
                      : "bg-[#D4A853] text-[#0A0A0F]"
                  }`}>
                    {pack.badge}
                  </span>
                )}
                <Coins className="h-10 w-10 text-[#D4A853] shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[#D4A853] text-xl font-bold">{pack.coins.toLocaleString()}</p>
                  <p className="text-[#8A8692] text-sm">${pack.price.toFixed(2)}</p>
                </div>
                <button
                  onClick={() => handleCheckout(pack.priceId, "payment")}
                  disabled={loadingCheckout === pack.priceId}
                  className="rounded-lg bg-[#D4A853] px-5 py-2 text-sm font-semibold text-[#0A0A0F] transition-all hover:brightness-110 disabled:opacity-50"
                >
                  {loadingCheckout === pack.priceId ? "..." : "Buy"}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION E — Daily Claim */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold">Daily Rewards</h2>
          <div className="rounded-xl bg-[#14141F] border border-white/[0.06] p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4A853]/10">
              <Coins className="h-6 w-6 text-[#D4A853]" />
            </div>
            <div className="flex-1">
              <p className="font-semibold">Claim {FREE_TIER.DAILY_CLAIM} Free Coins</p>
              <p className="text-[#8A8692] text-sm">Come back every day for free LuxxaCoins</p>
            </div>
            <button
              onClick={handleClaim}
              disabled={mounted && wallet.hasClaimedToday()}
              className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all ${
                mounted && wallet.hasClaimedToday()
                  ? "bg-[#14141F] border border-white/[0.06] text-[#8A8692] cursor-not-allowed"
                  : "bg-[#C2506A] text-white hover:brightness-110"
              }`}
            >
              {mounted && wallet.hasClaimedToday() ? "Come back tomorrow!" : "Claim"}
            </button>
          </div>
        </section>

        {/* SECTION F — Spin Wheel */}
        <section className="space-y-4">
          <div className="flex items-baseline gap-3">
            <h2 className="font-serif text-2xl font-semibold">Lucky Spin</h2>
            <span className="text-[#8A8692] text-sm">{wallet.spinsRemaining} spin{wallet.spinsRemaining !== 1 ? "s" : ""} left today</span>
          </div>
          <div className="rounded-xl bg-[#14141F] border border-white/[0.06] p-8 flex flex-col items-center gap-6">
            {/* Wheel */}
            <div className="relative h-56 w-56">
              <div
                className="h-full w-full rounded-full border-4 border-[#D4A853]/30 transition-transform"
                style={{
                  background: `conic-gradient(${SEGMENT_COLORS.map((c, i) => `${c} ${i * 45}deg ${(i + 1) * 45}deg`).join(", ")})`,
                  transform: `rotate(${spinRotation}deg)`,
                  transitionDuration: spinning ? "3s" : "0s",
                  transitionTimingFunction: "cubic-bezier(0.33, 1, 0.68, 1)",
                }}
              >
                {WHEEL_SEGMENTS.map((val, i) => {
                  const angle = i * 45 + 22.5;
                  const rad = (angle * Math.PI) / 180;
                  const x = 50 + 32 * Math.cos(rad);
                  const y = 50 + 32 * Math.sin(rad);
                  return (
                    <span
                      key={i}
                      className="absolute text-xs font-bold text-white drop-shadow-md"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      {val === 0 ? "Retry" : val}
                    </span>
                  );
                })}
              </div>
              {/* Pointer */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[14px] border-l-transparent border-r-transparent border-t-[#D4A853]" />
            </div>

            {spinResult !== null && (
              <p className="text-lg font-semibold">
                {spinResult > 0
                  ? <span className="text-[#D4A853]">You won {spinResult} coins!</span>
                  : <span className="text-[#8A8692]">Try again next time!</span>}
              </p>
            )}

            <button
              onClick={handleSpin}
              disabled={spinning || wallet.spinsRemaining <= 0}
              className="rounded-lg bg-[#D4A853] px-8 py-3 text-sm font-bold text-[#0A0A0F] uppercase tracking-wider transition-all hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {spinning ? "Spinning..." : "Spin!"}
            </button>
          </div>
        </section>
      </div>

      {/* Celebration Modal */}
      {/* Coin Rain */}
      {showCoinRain && (
        <div className="fixed inset-0 z-[55] pointer-events-none overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="absolute w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_4px_rgba(212,168,83,0.5)]"
              style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 1.5}s`, animation: "coinFall 3s ease-in forwards" }} />
          ))}
        </div>
      )}

      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="mx-4 w-full max-w-sm rounded-2xl bg-[#14141F] border border-[#D4A853]/30 p-8 text-center space-y-4 shadow-2xl">
            <div className="text-5xl">&#127881;</div>
            <h3 className="font-serif text-2xl font-bold">Payment Successful!</h3>
            <p className="text-[#D4A853] text-xl font-semibold">
              +{purchaseAmount.toLocaleString()} LuxxaCoins
            </p>
            <p className="text-[#8A8692] text-sm">
              Your balance: <span className="text-[#F0EDE6] font-medium">{wallet.balance.toLocaleString()}</span>
            </p>
            <button
              onClick={() => setShowCelebration(false)}
              className="w-full rounded-lg bg-[#D4A853] py-3 text-sm font-semibold text-[#0A0A0F] transition-all hover:brightness-110"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
