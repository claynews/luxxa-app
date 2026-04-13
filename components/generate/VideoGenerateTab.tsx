"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  Coins, Loader2, X, Search, User, Film, MapPin, Shirt, Download, Heart, RefreshCw, Check,
} from "lucide-react";
import BottomSheet from "@/components/ui/BottomSheet";
import NotEnoughCoinsModal from "@/components/modals/NotEnoughCoinsModal";
import { useWallet } from "@/lib/hooks/useWallet";
import { COIN_COSTS } from "@/lib/stripe-config";
import { incrementDailyGenerationCount } from "@/lib/data/wallet";
import { characters as officialChars, type Character } from "@/lib/characters";
import { loadCustomCharacters } from "@/lib/data/custom-characters";
import { videoActions, videoActionCategories, type VideoAction } from "@/lib/video-actions";
import { settings as settingsList, settingCategories, type Setting } from "@/lib/settings";
import { outfits as outfitsList, outfitCategories, type Outfit } from "@/lib/outfits";

type Sheet = "character" | "action" | "setting" | "outfit" | null;

const PROGRESS = ["Processing frames...", "Rendering motion...", "Adding smooth transitions...", "Applying style...", "Almost ready..."];

function hashColor(n: string) { let h = 0; for (let i = 0; i < n.length; i++) h = n.charCodeAt(i) + ((h << 5) - h); return `hsl(${Math.abs(h) % 360}, 55%, 40%)`; }

interface Props {
  animateImageUrl?: string;
  onClearAnimate?: () => void;
}

export default function VideoGenerateTab({ animateImageUrl, onClearAnimate }: Props) {
  const [sheet, setSheet] = useState<Sheet>(null);
  const [selChar, setSelChar] = useState<Character | null>(null);
  const [selAction, setSelAction] = useState<VideoAction | null>(null);
  const [selSetting, setSelSetting] = useState<Setting | null>(null);
  const [selOutfit, setSelOutfit] = useState<Outfit | null>(null);
  const [customPrompt, setCustomPrompt] = useState("");
  const [mode, setMode] = useState<"t2v" | "i2v">(animateImageUrl ? "i2v" : "t2v");

  const wallet = useWallet();
  const [showCoinModal, setShowCoinModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const [charSearch, setCharSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("");
  const [settingFilter, setSettingFilter] = useState("");
  const [outfitFilter, setOutfitFilter] = useState("");

  const [characters] = useState<Character[]>(() => [...officialChars, ...loadCustomCharacters()]);

  const abortRef = useRef<AbortController | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => { if (animateImageUrl) setMode("i2v"); }, [animateImageUrl]);

  const handleGenerate = useCallback(async () => {
    if (!selChar && mode === "t2v") return;
    if (!wallet.canAfford(COIN_COSTS.VIDEO_GENERATION)) { setShowCoinModal(true); return; }
    setIsGenerating(true);
    setError(null);
    setVideoUrl(null);

    let idx = 0;
    setProgressMsg(PROGRESS[0]);
    progressRef.current = setInterval(() => { idx = (idx + 1) % PROGRESS.length; setProgressMsg(PROGRESS[idx]); }, 4000);

    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const timeout = setTimeout(() => ctrl.abort(), 180000);

    const parts: string[] = [];
    if (selAction) parts.push(selAction.promptFragment);
    if (selOutfit) parts.push(selOutfit.promptFragment);
    if (selChar) parts.push(selChar.promptBase);
    if (selSetting) parts.push(selSetting.promptFragment);
    if (customPrompt.trim()) parts.push(customPrompt.trim());
    parts.push("photorealistic, smooth motion");

    try {
      const res = await fetch("/api/generate/video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          prompt: parts.join(", "),
          mode,
          characterId: selChar?.id,
          imageBase64: animateImageUrl?.replace(/^data:image\/\w+;base64,/, "") ?? undefined,
        }),
      });

      const data = await res.json();
      if (data.success && data.videoUrl) {
        wallet.deductCoins(COIN_COSTS.VIDEO_GENERATION, "Video generation");
        incrementDailyGenerationCount();
        setVideoUrl(data.videoUrl);
      } else {
        setError(data.error ?? "Video generation failed.");
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        setError("Could not reach video server.");
      }
    } finally {
      clearTimeout(timeout);
      if (progressRef.current) clearInterval(progressRef.current);
      abortRef.current = null;
      setIsGenerating(false);
    }
  }, [selChar, selAction, selOutfit, selSetting, customPrompt, mode, animateImageUrl]);

  const canGenerate = mode === "i2v" ? !!animateImageUrl : !!selChar;

  return (
    <div className="space-y-4">
      {/* Mode indicator */}
      {mode === "i2v" && animateImageUrl && (
        <div className="flex items-center gap-3 p-3 rounded-card bg-gold/5 border border-gold/20">
          <Film className="w-5 h-5 text-gold flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-gold font-medium">Image to Video Mode</p>
            <p className="text-[10px] text-text-muted">Animating your generated image</p>
          </div>
          <button onClick={() => { setMode("t2v"); onClearAnimate?.(); }} className="text-xs text-text-muted hover:text-text-primary transition-colors">Switch to T2V</button>
        </div>
      )}

      {/* 2x2 Selection Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Character / Source Image */}
        <Card
          label={mode === "i2v" ? "Source Image" : "Character"}
          icon={<User className="w-6 h-6" />}
          selected={mode === "i2v" && animateImageUrl ? { name: "Your Image" } : selChar ? { name: selChar.name, avatarUrl: selChar.avatarUrl } : null}
          required
          onClick={() => mode === "t2v" && setSheet("character")}
          onClear={() => setSelChar(null)}
        />
        <Card
          label="Action"
          icon={<Film className="w-6 h-6" />}
          selected={selAction ? { name: selAction.name } : null}
          onClick={() => setSheet("action")}
          onClear={() => setSelAction(null)}
        />
        <Card
          label="Setting"
          icon={<MapPin className="w-6 h-6" />}
          selected={selSetting ? { name: selSetting.name } : null}
          onClick={() => setSheet("setting")}
          onClear={() => setSelSetting(null)}
        />
        <Card
          label="Outfit"
          icon={<Shirt className="w-6 h-6" />}
          selected={selOutfit ? { name: selOutfit.name } : null}
          onClick={() => setSheet("outfit")}
          onClear={() => setSelOutfit(null)}
        />
      </div>

      {/* Custom prompt */}
      <textarea value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)}
        placeholder="Add details like movement, expression, camera angle..."
        rows={2} className="w-full px-4 py-3 bg-surface rounded-card text-sm text-text-primary placeholder:text-text-muted border border-white/[0.06] focus:border-gold/40 focus:outline-none resize-none" />

      {/* Generate button */}
      {!isGenerating ? (
        <button onClick={handleGenerate} disabled={!canGenerate}
          className={`w-full flex items-center justify-center gap-2.5 py-4 rounded-button font-semibold text-sm transition-all ${canGenerate ? "bg-rose hover:bg-rose-hover text-white shadow-[0_0_24px_rgba(194,80,106,0.25)]" : "bg-surface border border-white/[0.06] text-text-muted cursor-not-allowed"}`}>
          <Coins className="w-4 h-4" />Generate Video — 20 LuxxaCoins
        </button>
      ) : (
        <div className="space-y-2">
          <div className="w-full flex items-center justify-center gap-2.5 py-4 rounded-button bg-rose/20 border border-rose/30 text-rose font-semibold text-sm">
            <Loader2 className="w-4 h-4 animate-spin" />{progressMsg}
          </div>
          <button onClick={() => { abortRef.current?.abort(); setIsGenerating(false); if (progressRef.current) clearInterval(progressRef.current); }}
            className="w-full py-2.5 rounded-button border border-white/[0.06] text-text-muted text-sm"><X className="w-4 h-4 inline mr-1" />Cancel</button>
        </div>
      )}

      {/* Loading animation */}
      {isGenerating && (
        <div className="mt-6 flex flex-col items-center justify-center py-12 animate-fade-in">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-full border-2 border-gold/20" />
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold animate-spin" style={{ animationDuration: "1.5s" }} />
            <div className="absolute inset-0 flex items-center justify-center"><Film className="w-7 h-7 text-gold/60" /></div>
          </div>
          <p className="mt-4 text-xs text-text-muted">This usually takes 30-120 seconds</p>
        </div>
      )}

      {/* Video result */}
      {videoUrl && !isGenerating && (
        <div className="mt-6 max-w-md mx-auto animate-fade-in">
          <div className="rounded-lg overflow-hidden border border-gold/20 shadow-[0_0_30px_rgba(212,168,83,0.1)]">
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <video src={videoUrl} controls autoPlay loop muted playsInline className="w-full bg-surface" />
          </div>
          <div className="flex gap-3 mt-3 justify-center">
            <a href={videoUrl} download="luxxa-video.mp4" className="p-2.5 rounded-button bg-gold/10 text-gold hover:bg-gold/20 transition-colors"><Download className="w-4 h-4" /></a>
            <button className="p-2.5 rounded-button bg-surface border border-white/[0.06] text-text-muted hover:text-rose transition-colors"><Heart className="w-4 h-4" /></button>
            <button onClick={handleGenerate} className="p-2.5 rounded-button bg-surface border border-white/[0.06] text-text-muted hover:text-gold transition-colors"><RefreshCw className="w-4 h-4" /></button>
          </div>
        </div>
      )}

      {/* Error */}
      {error && !isGenerating && (
        <div className="mt-4 max-w-sm mx-auto p-4 rounded-card bg-rose/10 border border-rose/20 text-center">
          <p className="text-sm text-rose">{error}</p>
          <button onClick={handleGenerate} disabled={!canGenerate} className="mt-3 w-full py-2 rounded-button border border-rose text-rose text-sm hover:bg-rose/10">Try Again</button>
        </div>
      )}

      {/* Bottom Sheets */}
      <BottomSheet title="Select Character" open={sheet === "character"} onClose={() => setSheet(null)}>
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input type="text" placeholder="Search..." value={charSearch} onChange={(e) => setCharSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-background rounded-button text-sm text-text-primary placeholder:text-text-muted border border-white/[0.06] focus:border-gold/40 focus:outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {characters.filter((c) => c.name.toLowerCase().includes(charSearch.toLowerCase())).map((c) => (
              <button key={c.id} onClick={() => { setSelChar(c); setSheet(null); }}
                className={`flex items-center gap-3 p-3 rounded-card border transition-all ${selChar?.id === c.id ? "border-gold bg-gold/[0.05]" : "border-white/[0.06] hover:border-white/[0.12]"}`}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0 overflow-hidden" style={{ backgroundColor: hashColor(c.name) }}>
                  {c.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.avatarUrl} alt="" className="w-full h-full object-cover" />
                  ) : c.name[0]}
                </div>
                <div className="text-left min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{c.name}, {c.age}</p>
                  <p className="text-[10px] text-text-muted truncate">{c.tags.slice(0, 2).join(", ")}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </BottomSheet>

      <BottomSheet title="Select Action" open={sheet === "action"} onClose={() => setSheet(null)}>
        <div className="space-y-3">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1">
            <Pill label="All" active={!actionFilter} onClick={() => setActionFilter("")} />
            {videoActionCategories.map((c) => <Pill key={c} label={c} active={actionFilter === c} onClick={() => setActionFilter(c)} />)}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(actionFilter ? videoActions.filter((a) => a.category === actionFilter) : videoActions).map((a) => (
              <button key={a.id} onClick={() => { setSelAction(a); setSheet(null); }}
                className={`aspect-square flex flex-col items-center justify-center gap-1 rounded-card border text-center transition-all ${selAction?.id === a.id ? "border-gold bg-gold/[0.05]" : "border-white/[0.06] bg-surface hover:border-white/[0.12]"}`}>
                <span className="text-xs font-medium text-text-primary">{a.name}</span>
                {selAction?.id === a.id && <Check className="w-3 h-3 text-gold" />}
              </button>
            ))}
          </div>
        </div>
      </BottomSheet>

      <BottomSheet title="Select Setting" open={sheet === "setting"} onClose={() => setSheet(null)}>
        <div className="space-y-3">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1">
            <Pill label="All" active={!settingFilter} onClick={() => setSettingFilter("")} />
            {settingCategories.map((c) => <Pill key={c} label={c} active={settingFilter === c} onClick={() => setSettingFilter(c)} />)}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(settingFilter ? settingsList.filter((s) => s.category === settingFilter) : settingsList).map((s) => (
              <button key={s.id} onClick={() => { setSelSetting(s); setSheet(null); }}
                className={`aspect-square flex items-center justify-center rounded-card border text-center transition-all ${selSetting?.id === s.id ? "border-gold bg-gold/[0.05]" : "border-white/[0.06] bg-surface hover:border-white/[0.12]"}`}>
                <span className="text-xs font-medium text-text-primary px-1">{s.name}</span>
              </button>
            ))}
          </div>
        </div>
      </BottomSheet>

      <BottomSheet title="Select Outfit" open={sheet === "outfit"} onClose={() => setSheet(null)}>
        <div className="space-y-3">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1">
            <Pill label="All" active={!outfitFilter} onClick={() => setOutfitFilter("")} />
            {outfitCategories.map((c) => <Pill key={c} label={c} active={outfitFilter === c} onClick={() => setOutfitFilter(c)} />)}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(outfitFilter ? outfitsList.filter((o) => o.category === outfitFilter) : outfitsList).map((o) => (
              <button key={o.id} onClick={() => { setSelOutfit(o); setSheet(null); }}
                className={`aspect-square flex items-center justify-center rounded-card border text-center transition-all ${selOutfit?.id === o.id ? "border-gold bg-gold/[0.05]" : "border-white/[0.06] bg-surface hover:border-white/[0.12]"}`}>
                <span className="text-xs font-medium text-text-primary px-1">{o.name}</span>
              </button>
            ))}
          </div>
        </div>
      </BottomSheet>

      {showCoinModal && (
        <NotEnoughCoinsModal needed={COIN_COSTS.VIDEO_GENERATION} current={wallet.balance} onClose={() => setShowCoinModal(false)} />
      )}
    </div>
  );
}

function Card({ label, icon, selected, required, onClick, onClear }: {
  label: string; icon: React.ReactNode; selected: { name: string; avatarUrl?: string } | null;
  required?: boolean; onClick: () => void; onClear: () => void;
}) {
  return (
    <button onClick={onClick}
      className={`relative flex flex-col items-center justify-center gap-2 aspect-square rounded-card transition-all duration-200 overflow-hidden ${
        selected ? "border-2 border-gold shadow-[0_0_16px_rgba(212,168,83,0.15)]" : required ? "border-2 border-rose/50 bg-surface hover:border-rose" : "border border-dashed border-white/[0.12] bg-surface hover:border-white/[0.25]"
      }`}>
      {selected ? (
        <>
          {selected.avatarUrl && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selected.avatarUrl} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </>
          )}
          <span className="relative z-10 text-sm font-semibold text-gold drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]">{selected.name}</span>
          <button onClick={(e) => { e.stopPropagation(); onClear(); }} className="absolute top-2 right-2 z-10 p-1 rounded-full bg-black/50 text-white/70 hover:text-rose"><X className="w-3 h-3" /></button>
        </>
      ) : (
        <>
          <span className="text-text-muted">{icon}</span>
          <span className="text-xs font-medium text-text-muted">{label}</span>
          {required && <span className="text-[10px] text-rose font-medium">Required</span>}
        </>
      )}
    </button>
  );
}

function Pill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${active ? "bg-rose text-white" : "bg-background text-text-muted border border-white/[0.06]"}`}>
      {label}
    </button>
  );
}
