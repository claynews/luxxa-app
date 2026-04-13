"use client";

import { useState } from "react";
import Link from "next/link";
import {
  X, Heart, Phone, Plus, Trash2,
  Users, Pen, AudioLines, Brain, UserCircle, Settings2, History,
} from "lucide-react";
import type { Character } from "@/lib/characters";
import type { ChatSettings } from "@/lib/data/chat-store";

interface Props {
  character: Character;
  settings: ChatSettings;
  onSettingsChange: (s: ChatSettings) => void;
  onNewChat: () => void;
  onDeleteChat: () => void;
  onClose: () => void;
}

const LUST_EMOJIS = ["😒", "😐", "😊", "🔥", "💀"];
const LUST_LABELS = [
  "Keeps things clean",
  "Mild flirting, mostly friendly",
  "Playful and suggestive",
  "Steamy and explicit",
  "Maximum intensity, no limits",
];

const SECTIONS = [
  { id: "members", label: "Members", icon: Users },
  { id: "writing", label: "Writing Style", icon: Pen },
  { id: "voice", label: "Voice", icon: AudioLines },
  { id: "memory", label: "Memory", icon: Brain },
  { id: "persona", label: "Persona", icon: UserCircle },
  { id: "preferences", label: "Preferences", icon: Settings2 },
  { id: "history", label: "History", icon: History },
];

export default function ChatSettingsPanel({
  character,
  settings,
  onSettingsChange,
  onNewChat,
  onDeleteChat,
  onClose,
}: Props) {
  const [likes, setLikes] = useState(0);
  const [openModal, setOpenModal] = useState<string | null>(null);

  return (
    <>
      {/* Right sidebar — desktop only */}
      <div className="hidden lg:flex flex-col w-80 flex-shrink-0 border-l border-white/[0.06] bg-[#14141F] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
          <span className="text-sm font-medium text-[#F0EDE6]">Info</span>
          <button onClick={onClose} className="p-1.5 rounded-button hover:bg-white/[0.06] text-[#8A8692] hover:text-[#F0EDE6] transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Character card */}
        <div className="p-4">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/[0.06]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={character.avatarUrl} alt={character.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="mt-3 text-base font-semibold text-[#F0EDE6] font-display">{character.name}, {character.age}</h3>
            <p className="mt-1 text-xs text-[#8A8692]">{character.personality}</p>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 mt-4">
            <Link href={`/characters/${character.id}`}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-button border border-[#C2506A]/30 text-[#C2506A] text-xs font-medium hover:bg-[#C2506A]/10 transition-colors">
              View Media
            </Link>
            <button disabled className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-button border border-white/[0.06] text-[#8A8692] text-xs opacity-50 cursor-not-allowed" title="Coming soon">
              <Phone className="w-3.5 h-3.5" />Call Me
            </button>
          </div>

          <button onClick={onNewChat}
            className="w-full mt-2 flex items-center justify-center gap-1.5 py-2 rounded-button border border-white/[0.06] text-[#8A8692] text-xs hover:text-[#F0EDE6] hover:border-white/[0.12] transition-colors">
            <Plus className="w-3.5 h-3.5" />New Chat
          </button>

          {/* Heart + creator */}
          <div className="flex items-center justify-between mt-3 px-1">
            <button onClick={() => setLikes(l => l + 1)} className="flex items-center gap-1.5 text-xs text-[#8A8692] hover:text-[#C2506A] transition-colors">
              <Heart className={`w-3.5 h-3.5 ${likes > 0 ? "fill-[#C2506A] text-[#C2506A]" : ""}`} />
              <span>{likes}</span>
            </button>
            <span className="text-xs text-[#8A8692]">by <span className="text-[#D4A853]">@luxxa</span></span>
          </div>
        </div>

        {/* Settings sections */}
        <div className="border-t border-white/[0.06]">
          {SECTIONS.map((s) => (
            <button key={s.id} onClick={() => setOpenModal(s.id)}
              className="w-full flex items-center gap-3 px-4 py-3.5 text-sm text-[#8A8692] hover:text-[#F0EDE6] hover:bg-white/[0.03] transition-colors border-b border-white/[0.04]">
              <s.icon className="w-4 h-4" />
              <span className="flex-1 text-left">{s.label}</span>
              <span className="text-[#8A8692]/30">›</span>
            </button>
          ))}
        </div>

        {/* Delete */}
        <div className="p-4 mt-auto">
          <button onClick={onDeleteChat}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-button text-[#C2506A] text-xs hover:bg-[#C2506A]/10 transition-colors">
            <Trash2 className="w-3.5 h-3.5" />Delete Chat
          </button>
        </div>
      </div>

      {/* ── Modals ── */}
      {openModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setOpenModal(null)}>
          <div className="bg-[#14141F] border border-white/[0.06] rounded-2xl w-full max-w-md mx-4 max-h-[80vh] overflow-y-auto animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
              <h3 className="text-base font-display text-[#F0EDE6]">
                {SECTIONS.find(s => s.id === openModal)?.label}
              </h3>
              <button onClick={() => setOpenModal(null)} className="p-1.5 rounded-button hover:bg-white/[0.06] text-[#8A8692]">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5">
              {openModal === "writing" && (
                <div className="space-y-6">
                  {/* Lust Level */}
                  <div>
                    <p className="text-xs text-[#8A8692] mb-3">Lust Level</p>
                    <div className="flex gap-2 mb-2">
                      {LUST_EMOJIS.map((emoji, i) => (
                        <button key={i} onClick={() => onSettingsChange({ ...settings, lustLevel: i + 1 })}
                          className={`flex-1 py-2.5 rounded-button text-lg transition-all ${settings.lustLevel === i + 1 ? "bg-[#C2506A]/20 border-2 border-[#C2506A] scale-110" : "bg-[#0A0A0F] border border-white/[0.06] hover:border-white/[0.12]"}`}>
                          {emoji}
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] text-[#8A8692] text-center">{LUST_LABELS[settings.lustLevel - 1]}</p>
                  </div>

                  {/* Response Length */}
                  <div>
                    <p className="text-xs text-[#8A8692] mb-3">Response Length</p>
                    <div className="flex gap-2">
                      {(["short", "balanced", "long"] as const).map((len) => (
                        <button key={len} onClick={() => onSettingsChange({ ...settings, responseLength: len })}
                          className={`flex-1 py-2 rounded-button text-xs font-medium capitalize transition-all ${settings.responseLength === len ? "bg-[#C2506A] text-white" : "bg-[#0A0A0F] border border-white/[0.06] text-[#8A8692] hover:text-[#F0EDE6]"}`}>
                          {len}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {openModal === "members" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-card bg-[#0A0A0F] border border-white/[0.06]">
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={character.avatarUrl} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-sm text-[#F0EDE6]">{character.name}, {character.age}</p>
                      <p className="text-[10px] text-[#8A8692]">{character.personality}</p>
                    </div>
                  </div>
                  <button disabled className="w-full py-2.5 rounded-button border border-dashed border-white/[0.12] text-[#8A8692] text-xs opacity-50 cursor-not-allowed" title="Group chats coming soon">
                    <Plus className="w-3.5 h-3.5 inline mr-1" />Add Character <span className="ml-1 px-1.5 py-0.5 rounded bg-[#C2506A]/10 text-[#C2506A] text-[9px]">new</span>
                  </button>
                </div>
              )}

              {openModal === "voice" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#8A8692]">Auto-play voice messages</span>
                    <div className="w-10 h-5 rounded-full bg-[#0A0A0F] border border-white/[0.06] relative cursor-not-allowed opacity-50">
                      <div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-[#8A8692] transition-transform" />
                    </div>
                  </div>
                  <p className="text-[11px] text-[#8A8692]/60 text-center py-4">Voice features coming soon</p>
                </div>
              )}

              {openModal === "memory" && (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-[#8A8692] mb-2">Auto Memory Log</p>
                    <div className="p-3 rounded-card bg-[#0A0A0F] border border-white/[0.06] min-h-[80px]">
                      <p className="text-xs text-[#8A8692]/40">Start chatting to generate memories</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-[#8A8692] mb-2">Pinned Memories</p>
                    <textarea placeholder="Add persistent memories here..." rows={3}
                      className="w-full p-3 rounded-card bg-[#0A0A0F] border border-white/[0.06] text-xs text-[#F0EDE6] placeholder:text-[#8A8692]/40 focus:outline-none focus:border-[#D4A853]/30 resize-none" />
                  </div>
                  <div>
                    <p className="text-xs text-[#8A8692] mb-2">Custom Instructions</p>
                    <textarea placeholder="Add additional instructions here..." rows={3}
                      className="w-full p-3 rounded-card bg-[#0A0A0F] border border-white/[0.06] text-xs text-[#F0EDE6] placeholder:text-[#8A8692]/40 focus:outline-none focus:border-[#D4A853]/30 resize-none" />
                  </div>
                </div>
              )}

              {openModal === "persona" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[#8A8692]">Include persona in images</span>
                    <div className="w-10 h-5 rounded-full bg-[#0A0A0F] border border-white/[0.06] relative cursor-pointer">
                      <div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-[#8A8692] transition-transform" />
                    </div>
                  </div>
                  <button className="w-full p-3 rounded-card border-2 border-[#C2506A]/30 bg-[#C2506A]/5 text-xs text-[#C2506A] text-left">
                    None — chat as yourself
                  </button>
                  <p className="text-[11px] text-[#8A8692]/60 text-center py-2">Custom personas coming soon</p>
                </div>
              )}

              {openModal === "preferences" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#8A8692]">Show background image</span>
                    <div className="w-10 h-5 rounded-full bg-[#C2506A] relative cursor-pointer">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-white transition-transform" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#8A8692]">Message sounds</span>
                    <button onClick={() => onSettingsChange({ ...settings, soundEnabled: !settings.soundEnabled })}
                      className={`w-10 h-5 rounded-full relative transition-colors ${settings.soundEnabled ? "bg-[#C2506A]" : "bg-[#0A0A0F] border border-white/[0.06]"}`}>
                      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${settings.soundEnabled ? "right-0.5" : "left-0.5"}`} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#8A8692]">Allow {character.name} to message you</span>
                    <div className="w-10 h-5 rounded-full bg-[#C2506A] relative cursor-pointer">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-white transition-transform" />
                    </div>
                  </div>
                </div>
              )}

              {openModal === "history" && (
                <div className="py-4 text-center">
                  <p className="text-xs text-[#8A8692]/60">No other chats</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
