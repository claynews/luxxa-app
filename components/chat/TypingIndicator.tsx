"use client";

import Image from "next/image";

interface TypingIndicatorProps {
  characterImageUrl: string;
  characterName: string;
}

export default function TypingIndicator({
  characterImageUrl,
  characterName,
}: TypingIndicatorProps) {
  return (
    <div className="flex gap-2.5 max-w-[85%]">
      <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden bg-surface border border-white/[0.06]">
        <Image
          src={characterImageUrl}
          alt={characterName}
          width={32}
          height={32}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-surface border border-white/[0.06]">
        <div className="flex gap-1.5 items-center h-4">
          <span className="w-2 h-2 rounded-full bg-text-muted animate-[bounce_1.2s_ease-in-out_infinite]" />
          <span className="w-2 h-2 rounded-full bg-text-muted animate-[bounce_1.2s_ease-in-out_0.2s_infinite]" />
          <span className="w-2 h-2 rounded-full bg-text-muted animate-[bounce_1.2s_ease-in-out_0.4s_infinite]" />
        </div>
      </div>
    </div>
  );
}
