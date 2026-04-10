"use client";

interface SuggestedRepliesProps {
  onSelect: (text: string) => void;
  hasMessages: boolean;
}

const INITIAL_SUGGESTIONS = [
  "Tell me more about yourself",
  "What are you up to right now?",
  "What do you look like today?",
];

const CONVERSATION_SUGGESTIONS = [
  "Tell me more about that",
  "Send me a photo",
  "What are you wearing?",
];

export default function SuggestedReplies({
  onSelect,
  hasMessages,
}: SuggestedRepliesProps) {
  const suggestions = hasMessages ? CONVERSATION_SUGGESTIONS : INITIAL_SUGGESTIONS;

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {suggestions.map((text) => (
        <button
          key={text}
          onClick={() => onSelect(text)}
          className="flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium bg-surface/80 border border-white/[0.08] text-text-muted hover:text-text-primary hover:border-gold/30 transition-colors"
        >
          {text}
        </button>
      ))}
    </div>
  );
}
