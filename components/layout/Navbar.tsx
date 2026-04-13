"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import {
  Search, Coins, Bell, LogIn, Menu, X,
  User, HelpCircle, ChevronUp, DollarSign, Gift, ExternalLink, Crown,
} from "lucide-react";
import CoinAnimation from "@/components/ui/CoinAnimation";
import LowBalanceBanner from "@/components/ui/LowBalanceBanner";
import DailyLoginToast from "@/components/ui/DailyLoginToast";
import { useWallet } from "@/lib/hooks/useWallet";
import { useAuth } from "@/lib/auth/AuthContext";

const EXCLUDED_PATHS = ["/auth", "/affiliate"];

export default function Navbar() {
  const { user, profile } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [showNotifs, setShowNotifs] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const wallet = useWallet();

  const isExcluded = EXCLUDED_PATHS.some((p) => pathname.startsWith(p));

  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") ?? "");
  useEffect(() => { setSearchQuery(searchParams.get("q") ?? ""); }, [searchParams]);

  // Close drawer on route change
  useEffect(() => { setDrawerOpen(false); }, [pathname]);

  function handleSearch(value: string) {
    setSearchQuery(value);
    if (pathname === "/") {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set("q", value); else params.delete("q");
      router.replace(`/?${params.toString()}`, { scroll: false });
    } else if (value) {
      router.push(`/?q=${encodeURIComponent(value)}`);
    }
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-background/80 backdrop-blur-md border-b border-white/[0.06]">
        <div className="flex items-center justify-between h-full px-4 max-w-7xl mx-auto">

          {/* LEFT: Hamburger (mobile) + Logo */}
          <div className="flex items-center gap-2">
            {!isExcluded && (
              <button
                onClick={() => setDrawerOpen(true)}
                className="md:hidden p-1.5 -ml-1.5 rounded-button hover:bg-white/[0.04] transition-colors"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6 text-text-muted" />
              </button>
            )}
            <Link href="/" className="flex-shrink-0">
              <span className="font-display text-2xl font-bold tracking-wide text-gold">LUXXA</span>
            </Link>
          </div>

          {/* CENTER: Search bar (desktop only) */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input type="text" placeholder="Search characters..." value={searchQuery} onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-surface rounded-button text-sm text-text-primary placeholder:text-text-muted border border-white/[0.06] focus:border-gold/40 focus:outline-none transition-colors" />
            </div>
          </div>

          {/* RIGHT: User actions */}
          <div className="flex items-center gap-1.5">
            {user ? (
              <>
                {/* Avatar — mobile: small 24px, desktop: 32px */}
                <Link href="/profile" className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-gold flex items-center justify-center overflow-hidden flex-shrink-0">
                  {profile?.avatar_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[9px] md:text-xs font-bold text-gold">{profile?.display_name?.[0] || "U"}</span>
                  )}
                </Link>

                {/* Coin balance — compact on mobile */}
                <Link href="/pricing" className="relative flex items-center gap-1 md:gap-1.5 px-2 md:px-2.5 py-1.5 rounded-button hover:bg-white/[0.04] transition-colors">
                  <Coins className="w-3.5 h-3.5 md:w-4 md:h-4 text-gold" />
                  <span className="text-[13px] md:text-sm font-bold text-gold">{wallet.balance}</span>
                  <CoinAnimation coinDelta={wallet.coinDelta} />
                </Link>

                {/* Bell */}
                <div className="relative">
                  <button onClick={() => setShowNotifs(!showNotifs)} className="relative p-2 rounded-button hover:bg-white/[0.04] transition-colors">
                    <Bell className="w-5 h-5 text-text-muted" />
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">2</span>
                  </button>
                  {showNotifs && (
                    <div className="absolute right-0 top-full mt-2 w-80 bg-surface border border-white/[0.06] rounded-lg shadow-xl z-50 animate-fade-in">
                      <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
                        <p className="text-sm font-medium text-text-primary">Notifications</p>
                        <button onClick={() => setShowNotifs(false)} className="text-[10px] text-text-muted">&#10005;</button>
                      </div>
                      <div className="py-1">
                        {[
                          { text: "Valentina sent you a message", time: "2h ago", href: "/chat/valentina", unread: true },
                          { text: "Daily reward available!", time: "5h ago", href: "/pricing", unread: true },
                          { text: "Welcome to Luxxa!", time: "1d ago", href: "/", unread: false },
                        ].map((n, i) => (
                          <Link key={i} href={n.href} onClick={() => setShowNotifs(false)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/[0.03] transition-colors">
                            {n.unread && <span className="w-1.5 h-1.5 rounded-full bg-rose flex-shrink-0" />}
                            {!n.unread && <span className="w-1.5 h-1.5 flex-shrink-0" />}
                            <div className="flex-1 min-w-0">
                              <p className="text-xs text-text-primary truncate">{n.text}</p>
                              <p className="text-[10px] text-text-muted">{n.time}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <Link href="/notifications" onClick={() => setShowNotifs(false)} className="block text-center py-2.5 text-xs text-gold border-t border-white/[0.06]">View all</Link>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                {/* Anonymous: coin balance + sign in */}
                <Link href="/pricing" className="relative flex items-center gap-1 md:gap-1.5 px-2 md:px-2.5 py-1.5 rounded-button hover:bg-white/[0.04] transition-colors">
                  <Coins className="w-3.5 h-3.5 md:w-4 md:h-4 text-gold" />
                  <span className="text-[13px] md:text-sm font-bold text-gold">{wallet.balance}</span>
                  <CoinAnimation coinDelta={wallet.coinDelta} />
                </Link>
                <Link href="/auth" className="flex items-center gap-1.5 px-3 py-1.5 rounded-button bg-rose hover:bg-rose-hover text-white text-sm font-medium transition-colors">
                  <LogIn className="w-3.5 h-3.5" />Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ═══ MOBILE DRAWER SIDEBAR ═══ */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setDrawerOpen(false)}
          />
          {/* Drawer panel */}
          <aside
            className="absolute top-0 left-0 bottom-0 w-72 bg-surface border-r border-white/[0.06] flex flex-col animate-slide-in-left"
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between h-16 px-4 border-b border-white/[0.06]">
              <span className="font-display text-xl font-bold text-gold">LUXXA</span>
              <button onClick={() => setDrawerOpen(false)} className="p-1.5 rounded-button hover:bg-white/[0.04] transition-colors">
                <X className="w-5 h-5 text-text-muted" />
              </button>
            </div>

            {/* Drawer nav items */}
            <nav className="flex-1 flex flex-col px-3 py-4 overflow-y-auto">
              <Link href="/profile" onClick={() => setDrawerOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
                <User className="w-4 h-4" />Profile
              </Link>
              <Link href="/support" onClick={() => setDrawerOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
                <HelpCircle className="w-4 h-4" />Support
              </Link>

              {/* More toggle */}
              <button onClick={() => setMoreOpen(!moreOpen)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
                <ChevronUp className={`w-4 h-4 transition-transform duration-200 ${moreOpen ? "" : "rotate-180"}`} />
                More
              </button>

              {moreOpen && (
                <div className="ml-2 pl-4 border-l border-white/[0.04] space-y-0.5 animate-fade-in">
                  <Link href="/affiliate" onClick={() => setDrawerOpen(false)} className="flex items-center gap-3 px-3 py-2 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
                    <DollarSign className="w-3.5 h-3.5" />Affiliate
                  </Link>
                  <Link href="/profile" onClick={() => setDrawerOpen(false)} className="flex items-center gap-3 px-3 py-2 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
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
                className="flex items-center gap-3 px-3 py-2.5 rounded-button text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-colors">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
                Discord
              </a>

              <div className="flex-1" />

              {/* Upgrade CTA */}
              <Link href="/pricing" onClick={() => setDrawerOpen(false)} className="flex items-center gap-3 px-3 py-3 mt-4 rounded-button bg-rose/10 border border-rose/20 text-rose hover:bg-rose/15 transition-colors">
                <Crown className="w-4.5 h-4.5" />
                <div>
                  <span className="text-sm font-semibold">Upgrade</span>
                  <p className="text-[10px] text-rose/70 mt-0.5">Unlock all features</p>
                </div>
              </Link>

              {/* Terms */}
              <div className="mt-3 pt-3 border-t border-white/[0.04]">
                <Link href="/legal" onClick={() => setDrawerOpen(false)} className="block px-3 py-1.5 text-[11px] text-text-muted/50 hover:text-text-muted uppercase tracking-wider transition-colors">
                  Terms & Policies
                </Link>
              </div>
            </nav>
          </aside>
        </div>
      )}

      <LowBalanceBanner />
      <DailyLoginToast />
    </>
  );
}
