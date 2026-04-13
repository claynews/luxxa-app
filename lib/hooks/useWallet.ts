"use client";

import { useState, useEffect, useCallback } from "react";
import * as wallet from "@/lib/data/wallet";
import type { Transaction } from "@/lib/data/wallet";
import { useAuth } from "@/lib/auth/AuthContext";

export function useWallet() {
  const { user } = useAuth();
  const userId = user?.id;

  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [premium, setPremiumState] = useState(false);
  const [coinDelta, setCoinDelta] = useState<{ amount: number; type: "credit" | "debit" } | null>(null);

  const refresh = useCallback(async () => {
    if (userId) {
      // Supabase mode
      try {
        const b = await wallet.sbGetBalance(userId);
        setBalance(b);
        const txs = await wallet.sbGetTransactions(userId);
        setTransactions(txs);
        const p = await wallet.sbIsPremium(userId);
        setPremiumState(p);
      } catch {
        // Fallback to localStorage on error
        setBalance(wallet.getBalance());
        setTransactions(wallet.getTransactionHistory());
        setPremiumState(wallet.isPremium());
      }
    } else {
      // localStorage mode
      setBalance(wallet.getBalance());
      setTransactions(wallet.getTransactionHistory());
      setPremiumState(wallet.isPremium());
    }
  }, [userId]);

  useEffect(() => { refresh(); }, [refresh]);

  // One-time migration: localStorage → Supabase on first login
  useEffect(() => {
    if (!userId) return;
    const migKey = `luxxa-migrated-${userId}`;
    if (typeof window === "undefined" || localStorage.getItem(migKey)) return;
    const localBal = wallet.getBalance();
    if (localBal > 0) {
      wallet.sbAddCoins(userId, localBal, "Migrated from guest account").then(() => {
        wallet.clearAllData();
        localStorage.setItem(migKey, "1");
        refresh();
      }).catch(() => {});
    } else {
      localStorage.setItem(migKey, "1");
    }
  }, [userId, refresh]);

  const addCoins = useCallback(async (amount: number, reason: string) => {
    if (userId) {
      await wallet.sbAddCoins(userId, amount, reason);
    } else {
      wallet.addCoins(amount, reason);
    }
    await refresh();
    setCoinDelta({ amount, type: "credit" });
    setTimeout(() => setCoinDelta(null), 1200);
  }, [userId, refresh]);

  const deductCoins = useCallback(async (amount: number, reason: string): Promise<boolean> => {
    let ok: boolean;
    if (userId) {
      ok = await wallet.sbDeductCoins(userId, amount, reason);
    } else {
      ok = wallet.deductCoins(amount, reason);
    }
    if (ok) {
      await refresh();
      setCoinDelta({ amount, type: "debit" });
      setTimeout(() => setCoinDelta(null), 1200);
    }
    return ok;
  }, [userId, refresh]);

  const claimDaily = useCallback(async () => {
    if (userId) {
      const r = await wallet.sbClaimDaily(userId);
      if (r.success) await refresh();
      return r;
    }
    const r = wallet.claimDailyCoins();
    if (r.success) await refresh();
    return r;
  }, [userId, refresh]);

  const hasClaimedToday = useCallback((): boolean => {
    // Sync check for UI — use localStorage as fast path
    if (!userId) return wallet.hasClaimedToday();
    return false; // Will be refined by server check
  }, [userId]);

  const spin = useCallback(async () => {
    if (userId) {
      // For now, use localStorage spin logic and sync result to Supabase
      const r = wallet.spinWheel();
      if (r.success && r.amount > 0) {
        await wallet.sbAddCoins(userId, r.amount, "Lucky Spin 🎰");
        await refresh();
      }
      return r;
    }
    const r = wallet.spinWheel();
    if (r.success) await refresh();
    return r;
  }, [userId, refresh]);

  return {
    balance,
    addCoins,
    deductCoins,
    canAfford: (amount: number) => {
      // Sync check for immediate UI (uses cached balance)
      return balance >= amount;
    },
    claimDaily,
    hasClaimedToday,
    spin,
    spinsRemaining: wallet.getSpinsRemaining(),
    isPremium: premium,
    setPremium: async (s: boolean) => {
      if (userId) await wallet.sbSetPremium(userId, s);
      else wallet.setPremium(s);
      await refresh();
    },
    transactions,
    coinDelta,
    hasEverPurchased: wallet.hasEverPurchased,
    markFirstPurchase: async () => {
      if (userId) await wallet.sbMarkFirstPurchase(userId);
      else wallet.markFirstPurchase();
    },
    dailyMessagesUsed: wallet.getDailyMessageCount(),
    dailyGenerationsUsed: wallet.getDailyGenerationCount(),
    refresh,
  };
}
