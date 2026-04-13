"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Coins, User, Settings, Bell, Gift, Globe, MessageSquare, FileText, LogOut, ChevronRight, Copy } from "lucide-react";
import { useWallet } from "@/lib/hooks/useWallet";
import * as wallet from "@/lib/data/wallet";
import { useAuth } from "@/lib/auth/AuthContext";
import { Lock } from "lucide-react";

export default function ProfilePage() {
  const { user, profile, signOut: authSignOut } = useAuth();
  const { balance, transactions } = useWallet();
  const [username, setUsername] = useState("Guest");
  const [editing, setEditing] = useState(false);
  const [showToast, setShowToast] = useState<string | null>(null);

  useEffect(() => {
    if (profile?.display_name) setUsername(profile.display_name);
    else if (profile?.username) setUsername(profile.username);
    else setUsername(wallet.getUsername());
  }, [profile]);

  function saveUsername() {
    wallet.setUsername(username);
    if (user) wallet.sbUpdateUsername(user.id, username);
    setEditing(false);
  }

  function copyReferral() {
    navigator.clipboard.writeText(`https://luxxa.ai/ref/${username.toUpperCase()}`);
    setShowToast("Link copied!");
    setTimeout(() => setShowToast(null), 2000);
  }

  const menuItems = [
    { icon: User, label: "Personas", href: "/chat" },
    { icon: Bell, label: "Preferences & Notifications", href: "/notifications" },
    { icon: Globe, label: "Language", href: "#", onClick: () => { setShowToast("English only — more languages coming soon"); setTimeout(() => setShowToast(null), 2000); } },
    { icon: Gift, label: "Redeem Code", href: "#", onClick: () => { const code = prompt("Enter code:"); if (code === "LUXXA100") { wallet.addCoins(100, "Redeemed code LUXXA100"); setShowToast("+100 coins!"); } else if (code) { setShowToast("Invalid code"); } setTimeout(() => setShowToast(null), 2000); } },
    { icon: MessageSquare, label: "Support & Feedback", href: "#", onClick: () => { setShowToast("Email: support@luxxa.ai"); setTimeout(() => setShowToast(null), 3000); } },
    { icon: FileText, label: "Legal", href: "#" },
    { icon: Settings, label: "Account Management", href: "#" },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
      {/* Auth nudge for guests */}
      {!user && (
        <div className="flex items-center gap-3 mb-6 p-4 rounded-card bg-surface border-l-4 border-l-gold border border-white/[0.06]">
          <Lock className="w-5 h-5 text-gold flex-shrink-0" />
          <p className="text-xs text-text-muted flex-1">Sign in to save your progress across devices</p>
          <Link href="/auth" className="px-3 py-1.5 rounded-button bg-rose hover:bg-rose-hover text-white text-xs font-medium transition-colors">Sign In</Link>
        </div>
      )}

      {/* User info */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="w-20 h-20 rounded-full bg-surface border-2 border-gold/30 flex items-center justify-center mb-3 overflow-hidden">
          {profile?.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
          ) : (
            <User className="w-8 h-8 text-gold" />
          )}
        </div>
        {editing ? (
          <div className="flex gap-2">
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="px-3 py-1.5 bg-surface border border-white/[0.06] rounded-button text-sm text-text-primary focus:outline-none focus:border-gold/40" autoFocus />
            <button onClick={saveUsername} className="px-3 py-1.5 rounded-button bg-gold text-black text-sm font-medium">Save</button>
          </div>
        ) : (
          <button onClick={() => setEditing(true)} className="text-lg font-semibold text-text-primary hover:text-gold transition-colors">{username} ✏️</button>
        )}
        <p className="text-xs text-text-muted mt-1">{profile?.email || user?.email || "Not set"}</p>
      </div>

      {/* Balance */}
      <div className="rounded-card bg-surface border border-white/[0.06] p-6 text-center mb-4">
        <Coins className="w-12 h-12 text-gold mx-auto mb-2" />
        <p className="text-3xl font-bold font-display text-gold">{balance.toLocaleString()}</p>
        <p className="text-xs text-text-muted mt-1">LuxxaCoins</p>
        <Link href="/pricing" className="inline-block mt-4 px-6 py-2 rounded-button bg-rose hover:bg-rose-hover text-white text-sm font-medium transition-colors">Buy More</Link>
      </div>

      {/* Subscription */}
      <Link href="/pricing" className="flex items-center justify-between p-4 rounded-card bg-surface border border-white/[0.06] mb-4 hover:border-white/[0.12] transition-colors">
        <div>
          <p className="text-sm font-medium text-text-primary">Subscription</p>
          <p className="text-xs text-text-muted">{wallet.isPremium() ? "Premium ✦" : "Free"}</p>
        </div>
        <ChevronRight className="w-4 h-4 text-text-muted" />
      </Link>

      {/* Referral */}
      <div className="rounded-card bg-surface border border-gold/20 p-5 mb-4">
        <h3 className="text-base font-display text-gold mb-1">GIVE 1,000 · GET 1,000</h3>
        <p className="text-xs text-rose mb-3">Share the dream, earn coins</p>
        <p className="text-xs text-text-muted mb-1">You both get 1,000 coins when they subscribe</p>
        <p className="text-xs text-text-muted mb-3">Hit 10 referrals and unlock a 10,000 bonus</p>
        <div className="flex gap-1.5 mb-2">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="w-6 h-6 rounded-full border border-white/[0.06] bg-background" />
          ))}
        </div>
        <p className="text-[10px] text-text-muted mb-3">0 referred · 10 to go for 10k bonus</p>
        <button onClick={copyReferral} className="w-full py-2.5 rounded-button bg-rose hover:bg-rose-hover text-white text-sm font-medium transition-colors flex items-center justify-center gap-2">
          <Copy className="w-4 h-4" />Invite
        </button>
      </div>

      {/* Menu */}
      <div className="rounded-card bg-surface border border-white/[0.06] overflow-hidden mb-4">
        {menuItems.map((item) => (
          <Link key={item.label} href={item.href}
            onClick={(e) => { if (item.onClick) { e.preventDefault(); item.onClick(); } }}
            className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
            <item.icon className="w-4 h-4 text-text-muted" />
            <span className="flex-1 text-sm text-text-primary">{item.label}</span>
            <ChevronRight className="w-4 h-4 text-text-muted/30" />
          </Link>
        ))}
        <button onClick={async () => { if (confirm("Sign out?")) { if (user) await authSignOut(); else wallet.clearAllData(); window.location.href = "/"; } }}
          className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-rose/5 transition-colors">
          <LogOut className="w-4 h-4 text-rose" />
          <span className="text-sm text-rose">Sign Out</span>
        </button>
      </div>

      {/* Transactions */}
      <div className="rounded-card bg-surface border border-white/[0.06] p-4">
        <h3 className="text-sm font-medium text-text-primary mb-3">Transaction History</h3>
        {transactions.length === 0 ? (
          <p className="text-xs text-text-muted text-center py-4">No transactions yet</p>
        ) : (
          <div className="space-y-2">
            {transactions.slice(0, 10).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between text-xs">
                <span className="text-text-muted">{new Date(tx.timestamp).toLocaleDateString()}</span>
                <span className="text-text-primary flex-1 mx-3 truncate">{tx.reason}</span>
                <span className={tx.type === "credit" ? "text-emerald-400 font-medium" : "text-rose font-medium"}>
                  {tx.type === "credit" ? "+" : "-"}{tx.amount}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-button bg-surface border border-gold/20 text-sm text-gold shadow-lg animate-fade-in">{showToast}</div>
      )}
    </div>
  );
}
