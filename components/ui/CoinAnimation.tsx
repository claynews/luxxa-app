"use client";
import { useEffect, useState } from "react";

export default function CoinAnimation({ coinDelta }: { coinDelta: { amount: number; type: "credit" | "debit" } | null }) {
  const [show, setShow] = useState(false);
  const [data, setData] = useState<{ amount: number; type: "credit" | "debit" } | null>(null);

  useEffect(() => {
    if (!coinDelta) return;
    setData(coinDelta);
    setShow(true);
    const t = setTimeout(() => setShow(false), 1200);
    return () => clearTimeout(t);
  }, [coinDelta]);

  if (!show || !data) return null;

  return (
    <span className={`absolute -top-2 left-1/2 -translate-x-1/2 text-xs font-bold pointer-events-none z-50 ${data.type === "credit" ? "text-gold animate-[floatUp_1s_ease-out_forwards]" : "text-rose animate-[floatDown_0.8s_ease-out_forwards]"}`}>
      {data.type === "credit" ? "+" : "-"}{data.amount}
    </span>
  );
}
