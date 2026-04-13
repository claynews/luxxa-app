import { FREE_TIER } from "@/lib/stripe-config";

export interface Transaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  reason: string;
  timestamp: number;
}

interface WalletData {
  balance: number;
  transactions: Transaction[];
  isPremium: boolean;
  hasEverPurchased: boolean;
  lastClaimDate: string;
  lastVisitDate: string;
  spinsToday: { date: string; used: number };
  dailyMessages: { date: string; count: number };
  dailyGenerations: { date: string; count: number };
  username: string;
}

const KEY = "luxxa-wallet";

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function load(): WalletData {
  if (typeof window === "undefined") {
    return defaultData();
  }
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const d = defaultData();
      d.balance = FREE_TIER.WELCOME_BONUS;
      d.transactions.push({ id: `tx-${Date.now()}`, type: "credit", amount: FREE_TIER.WELCOME_BONUS, reason: "Welcome to Luxxa! 🎉", timestamp: Date.now() });
      save(d);
      return d;
    }
    return JSON.parse(raw);
  } catch {
    return defaultData();
  }
}

function defaultData(): WalletData {
  return {
    balance: 0,
    transactions: [],
    isPremium: false,
    hasEverPurchased: false,
    lastClaimDate: "",
    lastVisitDate: "",
    spinsToday: { date: "", used: 0 },
    dailyMessages: { date: "", count: 0 },
    dailyGenerations: { date: "", count: 0 },
    username: "Guest",
  };
}

function save(data: WalletData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch { /* full */ }
}

// ── Public API ──

export function getBalance(): number {
  return load().balance;
}

export function addCoins(amount: number, reason: string): void {
  const d = load();
  d.balance += amount;
  d.transactions.unshift({ id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, type: "credit", amount, reason, timestamp: Date.now() });
  save(d);
}

export function deductCoins(amount: number, reason: string): boolean {
  const d = load();
  if (d.balance < amount) return false;
  d.balance -= amount;
  d.transactions.unshift({ id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, type: "debit", amount, reason, timestamp: Date.now() });
  save(d);
  return true;
}

export function canAfford(amount: number): boolean {
  return load().balance >= amount;
}

export function getTransactionHistory(): Transaction[] {
  return load().transactions;
}

export function hasClaimedToday(): boolean {
  return load().lastClaimDate === today();
}

export function claimDailyCoins(): { success: boolean; amount: number } {
  if (hasClaimedToday()) return { success: false, amount: 0 };
  const d = load();
  const amount = FREE_TIER.DAILY_CLAIM;
  d.balance += amount;
  d.lastClaimDate = today();
  d.transactions.unshift({ id: `tx-${Date.now()}`, type: "credit", amount, reason: "Daily coin claim 🎁", timestamp: Date.now() });
  save(d);
  return { success: true, amount };
}

export function getSpinsRemaining(): number {
  const d = load();
  const maxSpins = d.isPremium ? FREE_TIER.DAILY_SPINS_PREMIUM : FREE_TIER.DAILY_SPINS_FREE;
  if (d.spinsToday.date !== today()) return maxSpins;
  return Math.max(0, maxSpins - d.spinsToday.used);
}

export function spinWheel(): { success: boolean; amount: number; spinsRemaining: number } {
  const d = load();
  const maxSpins = d.isPremium ? FREE_TIER.DAILY_SPINS_PREMIUM : FREE_TIER.DAILY_SPINS_FREE;
  if (d.spinsToday.date !== today()) {
    d.spinsToday = { date: today(), used: 0 };
  }
  if (d.spinsToday.used >= maxSpins) {
    return { success: false, amount: 0, spinsRemaining: 0 };
  }

  // Weighted random
  const weights = [
    { amount: 5, weight: 20 }, { amount: 10, weight: 25 }, { amount: 25, weight: 15 },
    { amount: 25, weight: 10 }, { amount: 50, weight: 10 }, { amount: 75, weight: 8 },
    { amount: 100, weight: 5 }, { amount: 0, weight: 7 },
  ];
  const total = weights.reduce((s, w) => s + w.weight, 0);
  let r = Math.random() * total;
  let result = 0;
  for (const w of weights) {
    r -= w.weight;
    if (r <= 0) { result = w.amount; break; }
  }

  d.spinsToday.used++;
  if (result > 0) {
    d.balance += result;
    d.transactions.unshift({ id: `tx-${Date.now()}`, type: "credit", amount: result, reason: "Lucky Spin 🎰", timestamp: Date.now() });
  }
  save(d);
  return { success: true, amount: result, spinsRemaining: maxSpins - d.spinsToday.used };
}

export function isPremium(): boolean { return load().isPremium; }
export function setPremium(status: boolean): void { const d = load(); d.isPremium = status; save(d); }
export function hasEverPurchased(): boolean { return load().hasEverPurchased; }
export function markFirstPurchase(): void { const d = load(); d.hasEverPurchased = true; save(d); }

export function getDailyMessageCount(): number {
  const d = load();
  return d.dailyMessages.date === today() ? d.dailyMessages.count : 0;
}

export function incrementDailyMessageCount(): void {
  const d = load();
  if (d.dailyMessages.date !== today()) d.dailyMessages = { date: today(), count: 0 };
  d.dailyMessages.count++;
  save(d);
}

export function getDailyGenerationCount(): number {
  const d = load();
  return d.dailyGenerations.date === today() ? d.dailyGenerations.count : 0;
}

export function incrementDailyGenerationCount(): void {
  const d = load();
  if (d.dailyGenerations.date !== today()) d.dailyGenerations = { date: today(), count: 0 };
  d.dailyGenerations.count++;
  save(d);
}

export function getUsername(): string { return load().username; }
export function setUsername(name: string): void { const d = load(); d.username = name; save(d); }

export function getLastVisitDate(): string { return load().lastVisitDate; }
export function setLastVisitDate(date: string): void { const d = load(); d.lastVisitDate = date; save(d); }

export function clearAllData(): void {
  if (typeof window !== "undefined") localStorage.removeItem(KEY);
}

// ════════════════════════════════════════════
// SUPABASE WALLET FUNCTIONS (for logged-in users)
// All existing localStorage functions above remain untouched.
// ════════════════════════════════════════════

import { createBrowserClient } from "@supabase/ssr";

function getSupabase() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export async function sbGetBalance(userId: string): Promise<number> {
  const { data } = await getSupabase().from("profiles").select("coin_balance").eq("id", userId).single();
  return data?.coin_balance ?? 0;
}

export async function sbAddCoins(userId: string, amount: number, reason: string): Promise<void> {
  const sb = getSupabase();
  await sb.rpc("increment_balance", { user_id: userId, amount });
  await sb.from("transactions").insert({ user_id: userId, type: "credit", amount, reason });
}

export async function sbDeductCoins(userId: string, amount: number, reason: string): Promise<boolean> {
  const sb = getSupabase();
  const { data } = await sb.from("profiles").select("coin_balance").eq("id", userId).single();
  if (!data || data.coin_balance < amount) return false;
  await sb.from("profiles").update({ coin_balance: data.coin_balance - amount }).eq("id", userId);
  await sb.from("transactions").insert({ user_id: userId, type: "debit", amount, reason });
  return true;
}

export async function sbCanAfford(userId: string, amount: number): Promise<boolean> {
  return (await sbGetBalance(userId)) >= amount;
}

export async function sbGetProfile(userId: string) {
  const { data } = await getSupabase().from("profiles").select("*").eq("id", userId).single();
  return data;
}

export async function sbClaimDaily(userId: string): Promise<{ success: boolean; amount: number }> {
  const sb = getSupabase();
  const { data } = await sb.from("profiles").select("daily_claim_date, coin_balance").eq("id", userId).single();
  if (!data) return { success: false, amount: 0 };
  const todayStr = today();
  if (data.daily_claim_date === todayStr) return { success: false, amount: 0 };
  await sb.from("profiles").update({ daily_claim_date: todayStr, coin_balance: data.coin_balance + FREE_TIER.DAILY_CLAIM }).eq("id", userId);
  await sb.from("transactions").insert({ user_id: userId, type: "credit", amount: FREE_TIER.DAILY_CLAIM, reason: "Daily coin claim 🎁" });
  return { success: true, amount: FREE_TIER.DAILY_CLAIM };
}

export async function sbHasClaimedToday(userId: string): Promise<boolean> {
  const { data } = await getSupabase().from("profiles").select("daily_claim_date").eq("id", userId).single();
  return data?.daily_claim_date === today();
}

export async function sbIsPremium(userId: string): Promise<boolean> {
  const { data } = await getSupabase().from("profiles").select("is_premium").eq("id", userId).single();
  return data?.is_premium ?? false;
}

export async function sbGetTransactions(userId: string): Promise<Transaction[]> {
  const { data } = await getSupabase().from("transactions").select("*").eq("user_id", userId).order("created_at", { ascending: false }).limit(50);
  return (data ?? []).map((t) => ({
    id: t.id, type: t.type as "credit" | "debit", amount: t.amount, reason: t.reason, timestamp: new Date(t.created_at).getTime(),
  }));
}

export async function sbUpdateUsername(userId: string, name: string): Promise<void> {
  await getSupabase().from("profiles").update({ username: name, display_name: name }).eq("id", userId);
}

export async function sbSetPremium(userId: string, status: boolean): Promise<void> {
  await getSupabase().from("profiles").update({ is_premium: status }).eq("id", userId);
}

export async function sbMarkFirstPurchase(userId: string): Promise<void> {
  await getSupabase().from("profiles").update({ has_ever_purchased: true }).eq("id", userId);
}
