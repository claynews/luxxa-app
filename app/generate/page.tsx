"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Coins,
  Loader2,
  ChevronDown,
  Dices,
  Copy,
  X,
  Search,
  ImageIcon,
  Video,
  Settings2,
  Sparkles,
  User,
  Accessibility,
  MapPin,
  Shirt,
  Film,
  Lock,
} from "lucide-react";
import BottomSheet from "@/components/ui/BottomSheet";
import NotEnoughCoinsModal from "@/components/modals/NotEnoughCoinsModal";
import { useWallet } from "@/lib/hooks/useWallet";
import { useAuth } from "@/lib/auth/AuthContext";
import AuthNudge from "@/components/ui/AuthNudge";
import { COIN_COSTS } from "@/lib/stripe-config";
import { incrementDailyGenerationCount, getDailyGenerationCount, isPremium as checkPremium } from "@/lib/data/wallet";
import ImageLightbox from "@/components/generate/ImageLightbox";
import VideoGenerateTab from "@/components/generate/VideoGenerateTab";
import { characters as officialChars, type Character } from "@/lib/characters";
import { loadCustomCharacters } from "@/lib/data/custom-characters";
import { poses, poseCategories, type Pose } from "@/lib/poses";
import { settings, settingCategories, type Setting } from "@/lib/settings";
import { outfits, outfitCategories, type Outfit } from "@/lib/outfits";
import {
  loadGallery,
  addToGallery,
  removeFromGallery,
  type GalleryImage,
} from "@/lib/data/gallery-store";

/* ─── Constants ─── */

const PROGRESS_MESSAGES = [
  "Creating your image...",
  "Applying style...",
  "Refining details...",
  "Adding final touches...",
  "Almost ready...",
];

const DEFAULT_NEGATIVE =
  "ugly, blurry, deformed, bad anatomy, extra fingers, extra limbs, fused fingers, mutated hands, poorly drawn face, cartoon, anime, CGI, plastic skin, watermark, text, censored, mosaic, blur over genitals, black bar, covered genitals, unrealistic genitalia, plastic body, mannequin, barbie doll anatomy, smooth featureless skin";

const ORIENTATIONS = [
  { label: "Portrait", w: 768, h: 1152 },
  { label: "Landscape", w: 1152, h: 768 },
  { label: "Square", w: 1024, h: 1024 },
];

/* ─── Helpers ─── */

function hashColor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return `hsl(${Math.abs(h) % 360}, 55%, 40%)`;
}

function estimateTokens(text: string): number {
  return Math.ceil(text.split(/\s+/).filter(Boolean).length * 1.3);
}

type SheetType = "character" | "pose" | "setting" | "outfit" | null;

/* ─── Page ─── */

export default function GeneratePage() {
  const wallet = useWallet();
  const { user: authUser } = useAuth();
  const [showCoinModal, setShowCoinModal] = useState(false);
  const [blurUnlocked, setBlurUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState<"image" | "video">("image");
  const [openSheet, setOpenSheet] = useState<SheetType>(null);

  // Selections
  const [selChar, setSelChar] = useState<Character | null>(null);
  const [selPose, setSelPose] = useState<Pose | null>(null);
  const [selSetting, setSelSetting] = useState<Setting | null>(null);
  const [selOutfit, setSelOutfit] = useState<Outfit | null>(null);
  const [customPrompt, setCustomPrompt] = useState("");

  // Advanced
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [orientation, setOrientation] = useState(0);
  const [steps, setSteps] = useState(30);
  const [cfgScale, setCfgScale] = useState(7.5);
  const [seed, setSeed] = useState("");
  const [negPrompt, setNegPrompt] = useState(DEFAULT_NEGATIVE);

  // Generation
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [lastUrl, setLastUrl] = useState<string | null>(null);
  const [lastSeed, setLastSeed] = useState<number | null>(null);
  const [genMode, setGenMode] = useState<string | null>(null);
  const [animateImageUrl, setAnimateImageUrl] = useState<string | null>(null);

  // Gallery
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [lightboxImg, setLightboxImg] = useState<GalleryImage | null>(null);
  const [showToast, setShowToast] = useState<string | null>(null);

  // Sheet filters
  const [charSearch, setCharSearch] = useState("");
  const [poseFilter, setPoseFilter] = useState("");
  const [settingFilter, setSettingFilter] = useState("");
  const [outfitFilter, setOutfitFilter] = useState("");

  const abortRef = useRef<AbortController | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [characters, setCharacters] = useState<Character[]>(officialChars);

  // Load custom characters + pre-select from URL
  useEffect(() => {
    const custom = loadCustomCharacters();
    const all = [...officialChars, ...custom];
    setCharacters(all);

    const params = new URLSearchParams(window.location.search);
    const charId = params.get("character");
    if (charId) {
      const found = all.find((c) => c.id === charId);
      if (found) setSelChar(found);
    }
  }, []);

  useEffect(() => { setGallery(loadGallery()); }, []);
  useEffect(() => {
    if (!showToast) return;
    const t = setTimeout(() => setShowToast(null), 2000);
    return () => clearTimeout(t);
  }, [showToast]);

  // Assembled prompt
  const promptParts: string[] = [];
  if (selPose) promptParts.push(selPose.description);
  if (selOutfit) promptParts.push(selOutfit.promptFragment);
  if (selChar) promptParts.push(selChar.promptBase);
  if (selSetting) promptParts.push(selSetting.promptFragment);
  if (customPrompt.trim()) promptParts.push(customPrompt.trim());
  promptParts.push("photorealistic, sharp focus");
  const assembledPrompt = promptParts.join(", ");
  const tokenEst = estimateTokens(assembledPrompt);
  const tokenColor = tokenEst <= 60 ? "text-emerald-400" : tokenEst <= 75 ? "text-yellow-400" : "text-rose";

  const canGenerate = selChar !== null;

  /* ─── Generate ─── */
  const handleGenerate = useCallback(async () => {
    if (!selChar || isGenerating) return;
    if (!wallet.canAfford(COIN_COSTS.IMAGE_GENERATION)) { setShowCoinModal(true); return; }
    setError(null);
    setIsGenerating(true);
    setLastUrl(null);
    setLastSeed(null);

    let msgIdx = 0;
    setProgressMsg(PROGRESS_MESSAGES[0]);
    progressRef.current = setInterval(() => {
      msgIdx = (msgIdx + 1) % PROGRESS_MESSAGES.length;
      setProgressMsg(PROGRESS_MESSAGES[msgIdx]);
    }, 3500);

    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const timeout = setTimeout(() => ctrl.abort(), 180_000);

    const ori = ORIENTATIONS[orientation];

    try {
      const res = await fetch("/api/generate/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          characterId: selChar.id,
          poseId: selPose?.id ?? undefined,
          settingId: selSetting?.id ?? undefined,
          outfitId: selOutfit?.id ?? undefined,
          prompt: customPrompt.trim() || undefined,
          negativePrompt: negPrompt,
          width: ori.w,
          height: ori.h,
          steps,
          cfgScale,
          seed: seed ? Number(seed) : -1,
          controlnetStrength: 0.75,
        }),
      });

      const data = await res.json();

      if (data.success && data.imageUrl) {
        wallet.deductCoins(COIN_COSTS.IMAGE_GENERATION, "Image generation");
        incrementDailyGenerationCount();
        setLastUrl(data.imageUrl);
        if (data.seed) setLastSeed(data.seed);
            if (data.mode) setGenMode(data.mode);
        const img: GalleryImage = {
          id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          imageUrl: data.imageUrl,
          timestamp: Date.now(),
          characterName: selChar.name,
          poseName: selPose?.name ?? "",
          outfitName: selOutfit?.name ?? "",
          backgroundName: selSetting?.name ?? "",
        };
        setGallery((prev) => addToGallery(prev, img));
      } else {
        setError(data.error ?? "Generation failed.");
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        setError("Could not reach generation server.");
      }
    } finally {
      clearTimeout(timeout);
      if (progressRef.current) clearInterval(progressRef.current);
      abortRef.current = null;
      setIsGenerating(false);
      setProgressMsg("");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selChar, selPose, selOutfit, selSetting, assembledPrompt, negPrompt, orientation, steps, cfgScale, seed, isGenerating, customPrompt]);

  /* ─── Render ─── */
  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex rounded-full border border-white/[0.06] overflow-hidden">
          <button
            onClick={() => setActiveTab("image")}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors ${activeTab === "image" ? "bg-rose text-white" : "bg-surface text-text-muted hover:text-text-primary"}`}
          >
            <ImageIcon className="w-4 h-4" />Image
          </button>
          <button
            onClick={() => setActiveTab("video")}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors ${activeTab === "video" ? "bg-rose text-white" : "bg-surface text-text-muted hover:text-text-primary"}`}
          >
            <Video className="w-4 h-4" />Video
          </button>
        </div>
        <div className="flex items-center gap-2">
          {genMode && (
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-medium ${genMode === "ComfyUI" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"}`}>
              {genMode === "ComfyUI" ? "ComfyUI" : "Basic"}
            </span>
          )}
          <button className="flex items-center gap-2 px-4 py-2 rounded-button bg-surface border border-white/[0.06] text-sm text-text-muted hover:text-text-primary transition-colors">
            <Sparkles className="w-4 h-4 text-gold" />Presets
          </button>
        </div>
      </div>

      {activeTab === "video" ? (
        <VideoGenerateTab
          animateImageUrl={animateImageUrl ?? undefined}
          onClearAnimate={() => setAnimateImageUrl(null)}
        />
      ) : (
        <>
          {/* ── 2x2 Selection Grid ── */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <SelectorCard
              label="Character"
              icon={<User className="w-6 h-6" />}
              selected={selChar ? { name: selChar.name, avatarUrl: selChar.avatarUrl } : null}
              required
              onClick={() => { setCharSearch(""); setOpenSheet("character"); }}
              onClear={() => setSelChar(null)}
            />
            <SelectorCard
              label="Pose"
              icon={<Accessibility className="w-6 h-6" />}
              selected={selPose ? { name: selPose.name } : null}
              onClick={() => { setPoseFilter(""); setOpenSheet("pose"); }}
              onClear={() => setSelPose(null)}
            />
            <SelectorCard
              label="Setting"
              icon={<MapPin className="w-6 h-6" />}
              selected={selSetting ? { name: selSetting.name } : null}
              onClick={() => { setSettingFilter(""); setOpenSheet("setting"); }}
              onClear={() => setSelSetting(null)}
            />
            <SelectorCard
              label="Outfit"
              icon={<Shirt className="w-6 h-6" />}
              selected={selOutfit ? { name: selOutfit.name } : null}
              onClick={() => { setOutfitFilter(""); setOpenSheet("outfit"); }}
              onClear={() => setSelOutfit(null)}
            />
          </div>

          {/* Custom prompt */}
          <div className="mb-4">
            <textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="Add details like lighting, expression, camera angle..."
              rows={2}
              className="w-full px-4 py-3 bg-surface rounded-card text-sm text-text-primary placeholder:text-text-muted border border-white/[0.06] focus:border-gold/40 focus:outline-none transition-colors resize-none"
            />
          </div>

          {/* Prompt preview + token counter */}
          {canGenerate && (
            <div className="mb-4 px-3 py-2.5 rounded-card bg-surface/50 border border-white/[0.06]">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-text-muted uppercase tracking-wider">Prompt Preview</span>
                <span className={`text-[10px] font-medium ${tokenColor}`}>
                  ~{tokenEst} tokens {tokenEst > 75 ? "(truncated)" : tokenEst > 60 ? "(risky)" : "(safe)"}
                </span>
              </div>
              <p className="text-[10px] text-text-muted/50 line-clamp-2">{assembledPrompt}</p>
            </div>
          )}

          {/* Advanced settings */}
          <div className="mb-6 rounded-card bg-surface border border-white/[0.06] overflow-hidden">
            <button onClick={() => setShowAdvanced(!showAdvanced)} className="w-full flex items-center gap-2 px-4 py-3">
              <Settings2 className="w-4 h-4 text-text-muted" />
              <span className="text-sm text-text-muted">Advanced Settings</span>
              <ChevronDown className={`ml-auto w-4 h-4 text-text-muted transition-transform ${showAdvanced ? "rotate-180" : ""}`} />
            </button>
            {showAdvanced && (
              <div className="px-4 pb-4 space-y-5 border-t border-white/[0.06] pt-4">
                {/* Orientation */}
                <div>
                  <p className="text-xs text-text-muted mb-2">Orientation</p>
                  <div className="flex gap-2">
                    {ORIENTATIONS.map((o, i) => (
                      <button key={o.label} onClick={() => setOrientation(i)}
                        className={`flex-1 px-3 py-2 rounded-button text-xs font-medium transition-colors ${orientation === i ? "bg-rose text-white" : "bg-background border border-white/[0.06] text-text-muted"}`}
                      >{o.label}</button>
                    ))}
                  </div>
                </div>
                {/* Steps */}
                <div>
                  <div className="flex justify-between mb-2">
                    <p className="text-xs text-text-muted">Quality (Steps)</p>
                    <span className="text-xs text-gold font-medium">{steps}</span>
                  </div>
                  <input type="range" min={15} max={50} step={1} value={steps} onChange={(e) => setSteps(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-background rounded-full appearance-none cursor-pointer accent-rose" />
                </div>
                {/* CFG */}
                <div>
                  <div className="flex justify-between mb-2">
                    <p className="text-xs text-text-muted">Prompt Strength (CFG)</p>
                    <span className="text-xs text-gold font-medium">{cfgScale.toFixed(1)}</span>
                  </div>
                  <input type="range" min={4} max={15} step={0.5} value={cfgScale} onChange={(e) => setCfgScale(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-background rounded-full appearance-none cursor-pointer accent-rose" />
                </div>
                {/* Seed */}
                <div>
                  <p className="text-xs text-text-muted mb-2">Seed</p>
                  <div className="flex gap-2">
                    <input type="number" placeholder="Random" value={seed} onChange={(e) => setSeed(e.target.value)}
                      className="flex-1 px-3 py-2 bg-background rounded-button text-sm text-text-primary placeholder:text-text-muted border border-white/[0.06] focus:border-gold/40 focus:outline-none" />
                    <button onClick={() => setSeed("")} className="p-2 rounded-button bg-background border border-white/[0.06] text-text-muted hover:text-gold transition-colors">
                      <Dices className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {/* Negative */}
                <div>
                  <p className="text-xs text-text-muted mb-2">Negative Prompt</p>
                  <textarea value={negPrompt} onChange={(e) => setNegPrompt(e.target.value)} rows={3}
                    className="w-full px-3 py-2 bg-background rounded-button text-xs text-text-muted border border-white/[0.06] focus:border-gold/40 focus:outline-none resize-none" />
                  <button onClick={() => setNegPrompt(DEFAULT_NEGATIVE)} className="mt-1 text-[10px] text-gold hover:text-gold-hover">Reset to default</button>
                </div>
              </div>
            )}
          </div>

          {/* Generate button */}
          {!isGenerating ? (
            <button onClick={handleGenerate} disabled={!canGenerate}
              className={`w-full flex items-center justify-center gap-2.5 py-4 rounded-button font-semibold text-sm transition-all ${canGenerate ? "bg-rose hover:bg-rose-hover text-white shadow-[0_0_24px_rgba(194,80,106,0.25)]" : "bg-surface border border-white/[0.06] text-text-muted cursor-not-allowed"}`}
            >
              <Coins className="w-4 h-4" />Generate — 10 LuxxaCoins
            </button>
          ) : (
            <div className="space-y-2">
              <div className="w-full flex items-center justify-center gap-2.5 py-4 rounded-button bg-rose/20 border border-rose/30 text-rose font-semibold text-sm">
                <Loader2 className="w-4 h-4 animate-spin" />{progressMsg}
              </div>
              <button onClick={() => { abortRef.current?.abort(); setIsGenerating(false); if (progressRef.current) clearInterval(progressRef.current); }}
                className="w-full py-2.5 rounded-button border border-white/[0.06] text-text-muted text-sm hover:text-text-primary transition-colors"
              ><X className="w-4 h-4 inline mr-1" />Cancel</button>
            </div>
          )}

          {/* Luxury loading animation */}
          {isGenerating && (
            <div className="mt-8 flex flex-col items-center justify-center py-16 animate-fade-in">
              {/* Gold pulsing ring */}
              <div className="relative w-24 h-24">
                <div className="absolute inset-0 rounded-full border-2 border-gold/20" />
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold animate-spin" style={{ animationDuration: "1.5s" }} />
                <div className="absolute inset-2 rounded-full border border-gold/10 animate-pulse" style={{ animationDuration: "2s" }} />
                <div className="absolute inset-0 rounded-full shadow-[0_0_30px_rgba(212,168,83,0.15)] animate-pulse" style={{ animationDuration: "2.5s" }} />
                {/* Inner glow dot */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-gold/60 shadow-[0_0_12px_rgba(212,168,83,0.5)] animate-pulse" />
                </div>
              </div>
              {/* Progress message */}
              <p className="mt-6 text-sm text-text-muted transition-all duration-500 ease-in-out">
                {progressMsg}
              </p>
              <p className="mt-1 text-[10px] text-text-muted/40">
                This usually takes 15-30 seconds
              </p>
            </div>
          )}

          {/* Result */}
          {lastUrl && !isGenerating && (
            <div className="mt-6 max-w-md mx-auto animate-fade-in">
              <div className="relative rounded-lg overflow-hidden border border-gold/20 shadow-[0_0_30px_rgba(212,168,83,0.1)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={lastUrl} alt="Generated" className={`w-full max-h-[600px] object-contain bg-surface ${getDailyGenerationCount() > 3 && !checkPremium() && !blurUnlocked ? "blur-xl" : ""}`} />
                {getDailyGenerationCount() > 3 && !checkPremium() && !blurUnlocked && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm">
                    <Lock className="w-8 h-8 text-gold mb-3" />
                    <p className="text-sm text-text-primary font-medium mb-2">Free tier limit reached</p>
                    <button onClick={async () => { if (await wallet.deductCoins(10, "Unlock blurred image")) setBlurUnlocked(true); else setShowCoinModal(true); }}
                      className="px-4 py-2 rounded-button bg-gold hover:bg-gold-hover text-black text-sm font-medium transition-colors mb-2">Unlock — 10 LuxxaCoins</button>
                    <Link href="/pricing" className="text-xs text-rose hover:text-rose-hover">Subscribe for unlimited</Link>
                  </div>
                )}
              </div>
              {lastSeed !== null && (
                <div className="mt-2 flex items-center justify-center gap-2">
                  <span className="text-[10px] text-text-muted">Seed: {lastSeed}</span>
                  <button onClick={() => { navigator.clipboard.writeText(String(lastSeed)); setShowToast("Seed copied!"); }}
                    className="p-1 rounded text-text-muted hover:text-gold transition-colors"><Copy className="w-3 h-3" /></button>
                  <button onClick={() => setSeed(String(lastSeed))} className="text-[10px] text-gold hover:text-gold-hover">Use this seed</button>
                </div>
              )}
              {/* Animate button — switches to Video tab with I2V */}
              <button onClick={() => { setAnimateImageUrl(lastUrl); setActiveTab("video"); }}
                className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 rounded-button border border-gold/30 text-gold text-sm font-medium hover:bg-gold/10 transition-colors">
                <Film className="w-4 h-4" />Animate This Image
              </button>
              {!authUser && wallet.dailyGenerationsUsed >= 3 && (
                <div className="mt-3"><AuthNudge message="Sign in to save your creations forever" storageKey="genNudge" /></div>
              )}
            </div>
          )}

          {/* Error */}
          {error && !isGenerating && (
            <div className="mt-4 max-w-sm mx-auto p-4 rounded-card bg-rose/10 border border-rose/20">
              <p className="text-sm text-rose text-center">{error}</p>
              <button onClick={handleGenerate} disabled={!canGenerate}
                className="mt-3 w-full py-2 rounded-button border border-rose text-rose text-sm font-medium hover:bg-rose/10 transition-colors">Try Again</button>
            </div>
          )}

          {/* Gallery */}
          <div className="mt-8 border-t border-white/[0.06] pt-4">
            <div className="flex items-center mb-4">
              <span className="text-sm font-medium text-text-primary">Recent Generations</span>
              <span className="ml-auto text-xs text-text-muted">{gallery.length} images</span>
            </div>
            {gallery.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {gallery.map((img) => (
                  <button key={img.id} onClick={() => setLightboxImg(img)}
                    className="aspect-square rounded-card overflow-hidden border border-white/[0.06] hover:border-gold/30 transition-colors">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.imageUrl} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-muted text-center py-8">No images yet. Select a character and generate!</p>
            )}
          </div>
        </>
      )}

      {/* ── Bottom Sheets ── */}

      {/* Character */}
      <BottomSheet title="Select Character" open={openSheet === "character"} onClose={() => setOpenSheet(null)}>
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input type="text" placeholder="Search characters..." value={charSearch} onChange={(e) => setCharSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-background rounded-button text-sm text-text-primary placeholder:text-text-muted border border-white/[0.06] focus:border-gold/40 focus:outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {characters.filter((c) => c.name.toLowerCase().includes(charSearch.toLowerCase())).map((c) => (
              <button key={c.id} onClick={() => { setSelChar(c); setOpenSheet(null); }}
                className={`flex items-center gap-3 p-3 rounded-card border transition-all ${selChar?.id === c.id ? "border-gold bg-gold/[0.05]" : "border-white/[0.06] hover:border-white/[0.12]"}`}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ backgroundColor: hashColor(c.name) }}>
                  {c.name[0]}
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

      {/* Pose */}
      <BottomSheet title="Select Pose" open={openSheet === "pose"} onClose={() => setOpenSheet(null)}>
        <div className="space-y-3">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1">
            <FilterPill label="All" active={poseFilter === ""} onClick={() => setPoseFilter("")} />
            {poseCategories.map((cat) => (
              <FilterPill key={cat} label={cat} active={poseFilter === cat} onClick={() => setPoseFilter(cat)} />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(poseFilter ? poses.filter((p) => p.category === poseFilter) : poses).map((p) => (
              <button key={p.id} onClick={() => { setSelPose(p); setOpenSheet(null); }}
                className={`aspect-square flex flex-col items-center justify-center gap-1 rounded-card border text-center transition-all ${selPose?.id === p.id ? "border-gold bg-gold/[0.05]" : "border-white/[0.06] bg-surface hover:border-white/[0.12]"}`}>
                <span className="text-xs font-medium text-text-primary">{p.name}</span>
                {p.isNSFW && <span className="w-1.5 h-1.5 rounded-full bg-rose" />}
              </button>
            ))}
          </div>
        </div>
      </BottomSheet>

      {/* Setting */}
      <BottomSheet title="Select Setting" open={openSheet === "setting"} onClose={() => setOpenSheet(null)}>
        <div className="space-y-3">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1">
            <FilterPill label="All" active={settingFilter === ""} onClick={() => setSettingFilter("")} />
            {settingCategories.map((cat) => (
              <FilterPill key={cat} label={cat} active={settingFilter === cat} onClick={() => setSettingFilter(cat)} />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(settingFilter ? settings.filter((s) => s.category === settingFilter) : settings).map((s) => (
              <button key={s.id} onClick={() => { setSelSetting(s); setOpenSheet(null); }}
                className={`aspect-square flex items-center justify-center rounded-card border text-center transition-all ${selSetting?.id === s.id ? "border-gold bg-gold/[0.05]" : "border-white/[0.06] bg-surface hover:border-white/[0.12]"}`}>
                <span className="text-xs font-medium text-text-primary px-1">{s.name}</span>
              </button>
            ))}
          </div>
        </div>
      </BottomSheet>

      {/* Outfit */}
      <BottomSheet title="Select Outfit" open={openSheet === "outfit"} onClose={() => setOpenSheet(null)}>
        <div className="space-y-3">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1">
            <FilterPill label="All" active={outfitFilter === ""} onClick={() => setOutfitFilter("")} />
            {outfitCategories.map((cat) => (
              <FilterPill key={cat} label={cat} active={outfitFilter === cat} onClick={() => setOutfitFilter(cat)} />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(outfitFilter ? outfits.filter((o) => o.category === outfitFilter) : outfits).map((o) => (
              <button key={o.id} onClick={() => { setSelOutfit(o); setOpenSheet(null); }}
                className={`aspect-square flex items-center justify-center rounded-card border text-center transition-all ${selOutfit?.id === o.id ? "border-gold bg-gold/[0.05]" : "border-white/[0.06] bg-surface hover:border-white/[0.12]"}`}>
                <span className="text-xs font-medium text-text-primary px-1">{o.name}</span>
              </button>
            ))}
          </div>
        </div>
      </BottomSheet>

      {/* Lightbox */}
      {lightboxImg && (
        <ImageLightbox
          imageUrl={lightboxImg.imageUrl}
          onClose={() => setLightboxImg(null)}
          onDelete={() => {
            setGallery((prev) => removeFromGallery(prev, [lightboxImg.id]));
            setLightboxImg(null);
          }}
        />
      )}

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-button bg-surface border border-gold/20 text-sm text-gold shadow-lg animate-fade-in">
          {showToast}
        </div>
      )}

      {showCoinModal && (
        <NotEnoughCoinsModal needed={COIN_COSTS.IMAGE_GENERATION} current={wallet.balance} onClose={() => setShowCoinModal(false)} />
      )}
    </div>
  );
}

/* ─── Sub-components ─── */

function SelectorCard({ label, icon, selected, required, onClick, onClear }: {
  label: string;
  icon: React.ReactNode;
  selected: { name: string; avatarUrl?: string; color?: string; initial?: string } | null;
  required?: boolean;
  onClick: () => void;
  onClear: () => void;
}) {
  return (
    <button onClick={onClick}
      className={`relative flex flex-col items-center justify-center gap-2 aspect-square rounded-card transition-all duration-200 overflow-hidden ${
        selected
          ? "border-2 border-gold shadow-[0_0_16px_rgba(212,168,83,0.15)]"
          : required
            ? "border-2 border-rose/50 bg-surface hover:border-rose"
            : "border border-dashed border-white/[0.12] bg-surface hover:border-white/[0.25]"
      }`}
    >
      {selected ? (
        <>
          {/* Avatar background image for character */}
          {selected.avatarUrl && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selected.avatarUrl} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </>
          )}
          {!selected.avatarUrl && selected.color && selected.initial && (
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ backgroundColor: selected.color }}>
              {selected.initial}
            </div>
          )}
          <span className="relative z-10 text-sm font-semibold text-gold drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]">{selected.name}</span>
          <button onClick={(e) => { e.stopPropagation(); onClear(); }}
            className="absolute top-2 right-2 z-10 p-1 rounded-full bg-black/50 text-white/70 hover:text-rose transition-colors">
            <X className="w-3 h-3" />
          </button>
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

function FilterPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors capitalize ${
        active ? "bg-rose text-white" : "bg-background text-text-muted border border-white/[0.06] hover:text-text-primary"
      }`}
    >{label}</button>
  );
}
