export const PRICE_IDS = {
  MONTHLY_SUB: "price_1TLXVMCkFdIw98lmAVAIzCly",
  YEARLY_SUB: "price_1TLXWUCkFdIw98lmpxeYjmIG",
  COINS_500: "price_1TLXX3CkFdIw98lmkszwV5NV",
  COINS_1000: "price_1TLXXXCkFdIw98lmTQNI4ouq",
  COINS_5000: "price_1TLXXvCkFdIw98lmrgCin5W6",
  COINS_10000: "price_1TLXYRCkFdIw98lmH2Sa4Qqg",
} as const;

export const COIN_COSTS = {
  IMAGE_GENERATION: 10,
  VIDEO_GENERATION: 20,
  CHARACTER_CREATION: 5,
  GENIUS_CHAT: 1,
  LIVELY_GENIUS_CHAT: 1,
  ULTRA_VOICE: 5,
} as const;

export const COIN_PACKS = [
  { id: "pack_500", name: "500 LuxxaCoins", coins: 500, price: 4.99, priceId: PRICE_IDS.COINS_500 },
  { id: "pack_1000", name: "1,000 LuxxaCoins", coins: 1000, price: 9.99, priceId: PRICE_IDS.COINS_1000, badge: "Most Popular", badgeColor: "rose" as const },
  { id: "pack_5000", name: "5,000 LuxxaCoins", coins: 5000, price: 39.99, priceId: PRICE_IDS.COINS_5000 },
  { id: "pack_10000", name: "10,000 LuxxaCoins", coins: 10000, price: 69.99, priceId: PRICE_IDS.COINS_10000, badge: "Best Value", badgeColor: "gold" as const },
] as const;

export const FREE_TIER = {
  WELCOME_BONUS: 100,
  DAILY_CLAIM: 50,
  DAILY_SPINS_FREE: 1,
  DAILY_SPINS_PREMIUM: 3,
  DAILY_CHAT_MESSAGES: 20,
  FREE_GENERATIONS_BEFORE_BLUR: 3,
  SUBSCRIPTION_MONTHLY_GRANT: 1000,
} as const;

/** Map priceId → coin amount for direct crediting on success redirect */
export function coinsForPriceId(priceId: string): number {
  const pack = COIN_PACKS.find((p) => p.priceId === priceId);
  return pack?.coins ?? 0;
}

export function isSubscriptionPrice(priceId: string): boolean {
  return priceId === PRICE_IDS.MONTHLY_SUB || priceId === PRICE_IDS.YEARLY_SUB;
}
