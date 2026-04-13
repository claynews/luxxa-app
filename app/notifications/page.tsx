"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { characters } from "@/lib/characters";

const NOTIFICATIONS = [
  { id: "1", charId: "valentina", text: "Valentina sent you a message", time: "2h ago", unread: true, href: "/chat/valentina" },
  { id: "2", charId: "serena", text: "Serena liked your generation", time: "5h ago", unread: true, href: "/chat/serena" },
  { id: "3", charId: "", text: "Daily reward available! 🎁", time: "8h ago", unread: false, href: "/pricing" },
  { id: "4", charId: "", text: "Welcome to Luxxa! 🎉", time: "1d ago", unread: false, href: "/" },
];

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(NOTIFICATIONS);

  function markAllRead() {
    setNotifs((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold font-display">Notifications</h1>
        <button onClick={markAllRead} className="text-sm text-rose hover:text-rose-hover transition-colors">Mark all as read</button>
      </div>

      <div className="space-y-1">
        <p className="text-xs text-text-muted px-1 mb-2">Today</p>
        {notifs.map((n) => {
          const char = n.charId ? characters.find((c) => c.id === n.charId) : null;
          return (
            <Link key={n.id} href={n.href}
              className="flex items-center gap-3 px-4 py-3 rounded-card hover:bg-white/[0.02] transition-colors">
              {n.unread && <span className="w-2 h-2 rounded-full bg-rose flex-shrink-0" />}
              {!n.unread && <span className="w-2 h-2 flex-shrink-0" />}
              {char ? (
                <div className="w-10 h-10 rounded-full overflow-hidden border border-white/[0.06] flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={char.avatarUrl} alt={char.name} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-surface border border-white/[0.06] flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-gold" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary">{n.text}</p>
                <p className="text-[10px] text-text-muted">{n.time}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {notifs.every((n) => !n.unread) && (
        <div className="text-center py-12">
          <Check className="w-10 h-10 text-gold mx-auto mb-3" />
          <p className="text-text-muted">You&apos;re all caught up!</p>
        </div>
      )}
    </div>
  );
}
