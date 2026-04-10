"use client";

import Image from "next/image";
import { useState } from "react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  characterName: string;
  characterImageUrl: string;
  timestamp: Date;
}

export default function ChatMessageBubble({
  role,
  content,
  characterName,
  characterImageUrl,
  timestamp,
}: ChatMessageProps) {
  const [showTime, setShowTime] = useState(false);
  const isUser = role === "user";

  return (
    <div
      className={`group flex gap-2.5 max-w-[85%] ${
        isUser ? "ml-auto flex-row-reverse" : ""
      }`}
      onMouseEnter={() => setShowTime(true)}
      onMouseLeave={() => setShowTime(false)}
    >
      {/* Avatar — only for assistant */}
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden bg-surface border border-white/[0.06]">
          <Image
            src={characterImageUrl}
            alt={characterName}
            width={32}
            height={32}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="flex flex-col gap-1">
        <div
          className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
            isUser
              ? "bg-rose/20 text-text-primary rounded-br-md"
              : "bg-surface border border-white/[0.06] text-text-primary rounded-bl-md"
          }`}
        >
          <p className="whitespace-pre-wrap">{content}</p>
        </div>

        {/* Timestamp on hover */}
        <span
          className={`text-[10px] text-text-muted/50 transition-opacity duration-200 ${
            showTime ? "opacity-100" : "opacity-0"
          } ${isUser ? "text-right" : "text-left"}`}
        >
          {timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
}
