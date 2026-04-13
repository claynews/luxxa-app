"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight, Sparkles, Check, RefreshCw, User, Grid3X3, Eye,
  Dumbbell, FileText, Camera, ChevronDown, Flame, Heart, Briefcase,
  Star, Brain, Volume2,
} from "lucide-react";
import {
  GENDERS, STYLES, ETHNICITIES, SKIN_TONES, EYE_COLORS, HAIR_COLORS,
  HAIR_STYLES, BODY_TYPES, BREAST_SIZES, BUTT_SIZES, VOICES,
  PERSONALITIES, OCCUPATIONS, RELATIONSHIPS, HOBBIES, FETISHES,
} from "@/lib/data/wizard-options";
import { addCustomCharacter, buildPromptBase, buildAvatarPrompt } from "@/lib/data/custom-characters";
import type { Character } from "@/lib/characters";
import { useWallet } from "@/lib/hooks/useWallet";
import { useAuth } from "@/lib/auth/AuthContext";
import AuthNudge from "@/components/ui/AuthNudge";
import NotEnoughCoinsModal from "@/components/modals/NotEnoughCoinsModal";

const STEP_META = [
  { icon: User, label: "Gender" },
  { icon: Grid3X3, label: "Ethnicity" },
  { icon: Eye, label: "Appearance" },
  { icon: Dumbbell, label: "Body" },
  { icon: FileText, label: "Personality" },
  { icon: Camera, label: "Generate" },
];

const FANTASY_IDS = ["elf", "alien", "demon"];
const STATUS_MSGS = ["Building appearance...", "Crafting personality...", "Adding unique traits...", "Generating image...", "Almost ready..."];

type DetailKey = "voice" | "personality" | "occupation" | "relationship" | "hobby" | "fetish";
const DETAIL_CARDS: { key: DetailKey; label: string; icon: typeof Volume2; options: string[] }[] = [
  { key: "voice", label: "Voice", icon: Volume2, options: VOICES },
  { key: "personality", label: "Personality", icon: Brain, options: PERSONALITIES },
  { key: "occupation", label: "Occupation", icon: Briefcase, options: OCCUPATIONS },
  { key: "relationship", label: "Relationship", icon: Heart, options: RELATIONSHIPS },
  { key: "hobby", label: "Hobby", icon: Star, options: HOBBIES },
  { key: "fetish", label: "Fetish", icon: Flame, options: FETISHES },
];

export default function CreatePage() {
  const router = useRouter();
  const wallet = useWallet();
  const { user: authUser } = useAuth();
  const [showCoinModal, setShowCoinModal] = useState(false);
  const [step, setStep] = useState(1);
  const [gender, setGender] = useState("");
  const [style, setStyle] = useState("");
  const [ethnicity, setEthnicity] = useState("");
  const [skinTone, setSkinTone] = useState("");
  const [eyeColor, setEyeColor] = useState("");
  const [hairColor, setHairColor] = useState("");
  const [hairStyle, setHairStyle] = useState("");
  const [bodyType, setBodyType] = useState("");
  const [breastSize, setBreastSize] = useState("");
  const [buttSize, setButtSize] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState(21);
  const [voice, setVoice] = useState("");
  const [personality, setPersonality] = useState("");
  const [occupation, setOccupation] = useState("");
  const [relationship, setRelationship] = useState("");
  const [hobby, setHobby] = useState("");
  const [fetish, setFetish] = useState("");
  const [greeting, setGreeting] = useState("");
  const [scenario, setScenario] = useState("");
  const [tagline, setTagline] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [genProgress, setGenProgress] = useState(0);
  const [genStatus, setGenStatus] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [activePersonalityCard, setActivePersonalityCard] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const detailValues: Record<DetailKey, string> = { voice, personality, occupation, relationship, hobby, fetish };
  const detailSetters: Record<DetailKey, (v: string) => void> = {
    voice: setVoice, personality: setPersonality, occupation: setOccupation,
    relationship: setRelationship, hobby: setHobby, fetish: setFetish,
  };
  const canNext = (): boolean => {
    if (step === 1) return !!gender && !!style;
    if (step === 2) return !!ethnicity && !!skinTone;
    if (step === 3) return !!eyeColor && !!hairColor && !!hairStyle;
    if (step === 4) return !!bodyType && !!breastSize && !!buttSize;
    if (step === 5) return !!name.trim();
    return step === 6 ? !!avatarUrl : true;
  };
  const generate = useCallback(async () => {
    if (!wallet.canAfford(5)) { setShowCoinModal(true); return; }
    setIsGenerating(true);
    setGenProgress(0);
    setGenStatus(STATUS_MSGS[0]);
    let msgIdx = 0;
    const iv = setInterval(() => {
      setGenProgress((p) => Math.min(p + 3, 95));
      msgIdx = (msgIdx + 1) % STATUS_MSGS.length;
      setGenStatus(STATUS_MSGS[msgIdx]);
    }, 1000);
    try {
      const prompt = buildAvatarPrompt({
        age, ethnicity, gender, hairColor, hairStyle, eyeColor,
        bodyType, skinTone, traits: [personality || "confident"],
      });
      const res = await fetch("/api/generate/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ characterId: "valentina", prompt, negativePrompt: "cartoon, anime, drawing, blurry, deformed, ugly, extra fingers, bad hands, watermark, text, low quality, nude, naked, topless, exposed nipples, exposed genitalia, nsfw", width: 768, height: 1024, steps: 30, cfgScale: 7 }),
      });
      const data = await res.json();
      if (data.success && data.imageUrl) { setAvatarUrl(data.imageUrl); wallet.deductCoins(5, "Character creation"); }
    } catch { /* generation failed */ } finally {
      clearInterval(iv);
      setGenProgress(100);
      setGenStatus("Complete!");
      setIsGenerating(false);
    }
  }, [age, ethnicity, gender, hairColor, hairStyle, eyeColor, bodyType, skinTone, personality]);

  useEffect(() => { if (step === 6 && !avatarUrl && !isGenerating) generate(); }, [step, avatarUrl, isGenerating, generate]);
  const saveCharacter = () => {
    const id = `custom-${Date.now()}`;
    const char: Character = {
      id, name: name || "My Character", age, ethnicity,
      bodyType: bodyType.toLowerCase() as Character["bodyType"],
      hairColor: hairColor.toLowerCase(), hairStyle: hairStyle.toLowerCase(),
      eyeColor: eyeColor.toLowerCase(), skinTone: skinTone.toLowerCase(),
      height: "average" as Character["height"],
      personality: tagline || ("A " + [personality, occupation].filter(Boolean).join(" ").toLowerCase() + " who is your " + (relationship || "companion").toLowerCase()),
      scenario: scenario || `You just met ${name}`,
      tags: [personality, occupation, relationship, hobby, fetish, isPublic ? "public" : "private"].filter(Boolean).map((s) => s.toLowerCase()),
      aesthetic: style.toLowerCase() as Character["aesthetic"],
      promptBase: buildPromptBase({ age, ethnicity, gender, hairColor: hairColor.toLowerCase(), hairStyle: hairStyle.toLowerCase(), eyeColor: eyeColor.toLowerCase(), bodyType: bodyType.toLowerCase(), skinTone: skinTone.toLowerCase(), height: "average" }),
      avatarUrl,
    };
    addCustomCharacter(char);
    return char;
  };

  // Save character and get the ID for navigation
  const [savedId, setSavedId] = useState("");

  if (showSuccess) {
    const charId = savedId || (() => { const c = saveCharacter(); setSavedId(c.id); return c.id; })();
    return (
      <div className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4">
        <div className="border border-gold/40 rounded-card bg-surface p-6 max-w-sm w-full text-center space-y-4 shadow-[0_0_60px_rgba(212,168,83,0.1)]">
          {avatarUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatarUrl} alt={name} className="w-48 h-auto mx-auto rounded-card border border-white/[0.06]" />
          )}
          <p className="text-gold text-sm font-medium">You&apos;ve created a new character</p>
          <h2 className="font-display text-2xl text-text-primary">{name}</h2>
          <p className="text-xs text-text-muted">{tagline || [personality, occupation].filter(Boolean).join(" ") || "Your custom companion"}</p>
          <div className="flex gap-3">
            <button onClick={() => router.push(`/generate?character=${charId}`)} className="flex-1 py-2.5 rounded-button border border-white/[0.12] text-text-primary text-sm font-medium hover:bg-white/[0.04] transition-colors">Generate</button>
            <button onClick={() => router.push(`/chat/${charId}`)} className="flex-1 py-2.5 rounded-button bg-rose text-white text-sm font-medium hover:bg-rose-hover transition-colors">Chat</button>
          </div>
          <button onClick={() => router.push("/")} className="text-sm text-text-muted hover:text-text-primary transition-colors">Explore characters</button>
          {!authUser && <div className="mt-4"><AuthNudge message="Sign in to save this character to your account" storageKey="createNudge" /></div>}
        </div>
      </div>
    );
  }

  const genderIcons: Record<string, string> = { Female: "\u2640", Male: "\u2642", Trans: "\u26A7" };
  const ages = Array.from({ length: 48 }, (_, i) => 18 + i);

  return (
    <main className="min-h-screen bg-background px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Stepper */}
        <div className="flex items-center justify-between mb-10 px-2">
          {STEP_META.map((s, i) => {
            const Icon = s.icon;
            const done = i + 1 < step;
            const current = i + 1 === step;
            return (
              <div key={s.label} className="flex items-center">
                <div className="flex flex-col items-center gap-1">
                  <button
                    onClick={() => done && setStep(i + 1)}
                    disabled={!done}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${done ? "bg-rose text-white cursor-pointer" : current ? "border-2 border-rose text-rose bg-transparent" : "bg-surface text-text-muted cursor-default"}`}
                  >
                    {done ? <Check size={16} /> : <Icon size={16} />}
                  </button>
                  <span className="text-[10px] text-text-muted">{s.label}</span>
                </div>
                {i < 5 && <div className={`w-6 sm:w-10 h-px mx-1 mb-4 ${done ? "bg-rose" : "bg-white/[0.06]"}`} />}
              </div>
            );
          })}
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-8 animate-fade-in">
            <h1 className="font-display text-3xl text-text-primary">Create Your Dream AI Companion</h1>
            <div>
              <p className="text-sm text-text-muted mb-3">Gender</p>
              <div className="flex gap-4">
                {GENDERS.map((g) => (
                  <button key={g} onClick={() => setGender(g)} className={`w-[120px] aspect-square rounded-card border flex flex-col items-center justify-center transition-all ${gender === g ? "border-2 border-rose bg-rose/5" : "border-white/[0.06] bg-surface hover:border-rose/40"}`}>
                    <span className="text-3xl mb-1">{genderIcons[g] ?? "?"}</span>
                    <span className="text-sm text-text-primary">{g}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-text-muted mb-3">Style</p>
              <div className="flex gap-4">
                {STYLES.map((s) => (
                  <button key={s} onClick={() => setStyle(s)} className={`flex-1 py-4 rounded-card border text-center transition-all ${style === s ? "border-2 border-rose bg-rose/5" : "border-white/[0.06] bg-surface hover:border-rose/40"}`}>
                    <span className="text-text-primary text-sm font-medium">{s}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="font-display text-2xl text-text-primary">Choose Ethnicity</h2>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {ETHNICITIES.map((e) => {
                const fantasy = FANTASY_IDS.includes(e.id);
                const isCustom = e.id === "custom";
                return (
                  <button key={e.id} onClick={() => !isCustom && setEthnicity(e.label)} disabled={isCustom}
                    className={`relative aspect-square rounded-card border flex items-center justify-center text-sm transition-all overflow-hidden
                      ${isCustom ? "border-dashed border-white/[0.06] opacity-40 cursor-not-allowed" : ethnicity === e.label ? "border-2 border-rose" : fantasy ? "border-white/[0.06] bg-gold/5 hover:border-rose/40" : "border-white/[0.06] bg-surface hover:border-rose/40"}`}>
                    {e.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={e.avatar} alt={e.label} className="absolute inset-0 w-full h-full object-cover opacity-60" />
                    ) : (
                      <div className={`absolute inset-0 ${fantasy ? "bg-gold/5" : "bg-surface"}`} />
                    )}
                    <span className="relative z-10 text-text-primary font-medium drop-shadow">{e.label}</span>
                    {ethnicity === e.label && <div className="absolute top-1.5 right-1.5 z-10 w-5 h-5 rounded-full bg-rose flex items-center justify-center"><Check size={12} className="text-white" /></div>}
                  </button>
                );
              })}
            </div>
            <div>
              <p className="text-sm text-text-muted mb-3">Skin Tone</p>
              <div className="flex gap-2 flex-wrap">
                {SKIN_TONES.map((st) => (
                  <button key={st.label} onClick={() => setSkinTone(st.label)}
                    className={`w-10 h-8 rounded-button transition-all ${skinTone === st.label ? "ring-2 ring-rose ring-offset-2 ring-offset-background" : ""}`}
                    style={{ backgroundColor: st.color }} title={st.label} />
                ))}
              </div>
              {skinTone && <p className="text-xs text-text-muted mt-2">{skinTone}</p>}
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="font-display text-2xl text-text-primary">Eye & Hair</h2>
            <div>
              <p className="text-sm text-text-muted mb-3">Eye Color</p>
              <div className="flex gap-3 flex-wrap">
                {EYE_COLORS.map((c) => (
                  <button key={c.label} onClick={() => setEyeColor(c.label)} title={c.label}
                    className={`w-8 h-8 rounded-full transition-all ${eyeColor === c.label ? "ring-2 ring-rose ring-offset-2 ring-offset-background" : ""}`}
                    style={{ backgroundColor: c.color }} />
                ))}
              </div>
              {eyeColor && <p className="text-xs text-text-muted mt-2">{eyeColor}</p>}
            </div>
            <div>
              <p className="text-sm text-text-muted mb-3">Hair Color</p>
              <div className="flex gap-3 flex-wrap">
                {HAIR_COLORS.map((c) => (
                  <button key={c.label} onClick={() => setHairColor(c.label)} title={c.label}
                    className={`w-8 h-8 rounded-full transition-all ${hairColor === c.label ? "ring-2 ring-rose ring-offset-2 ring-offset-background" : ""}`}
                    style={{ backgroundColor: c.color }} />
                ))}
              </div>
              {hairColor && <p className="text-xs text-text-muted mt-2">{hairColor}</p>}
            </div>
            <div>
              <p className="text-sm text-text-muted mb-3">Hair Style</p>
              <div className="grid grid-cols-5 gap-2">
                {HAIR_STYLES.map((h) => (
                  <button key={h} onClick={() => setHairStyle(h)}
                    className={`py-2 rounded-card border text-xs text-center transition-all ${hairStyle === h ? "border-rose bg-rose/10 text-text-primary" : "border-white/[0.06] bg-surface text-text-muted hover:border-rose/40"}`}>
                    {hairStyle === h && <Check size={10} className="inline mr-1" />}{h}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4 */}
        {step === 4 && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="font-display text-2xl text-text-primary">Body Type</h2>
            {([["Body Type", BODY_TYPES, bodyType, setBodyType], ["Breast Size", BREAST_SIZES, breastSize, setBreastSize], ["Butt Size", BUTT_SIZES, buttSize, setButtSize]] as const).map(([label, opts, val, setter]) => (
              <div key={label}>
                <p className="text-sm text-text-muted mb-3">{label}</p>
                <div className="grid grid-cols-5 gap-2">
                  {(opts as readonly string[]).map((o) => (
                    <button key={o} onClick={() => (setter as (v: string) => void)(o)}
                      className={`py-2.5 rounded-card border text-xs text-center transition-all ${val === o ? "border-rose bg-rose/10 text-text-primary" : "border-white/[0.06] bg-surface text-text-muted hover:border-rose/40"}`}>
                      {val === o && <Check size={10} className="inline mr-1" />}{o}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 5 */}
        {step === 5 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-display text-2xl text-text-primary">Personality</h2>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter a name..."
              className="w-full bg-surface border border-white/[0.06] rounded-card px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-rose/60" />
            <input type="text" value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder="Short tagline (e.g. 'A shy student with a wild side')"
              className="w-full bg-surface border border-white/[0.06] rounded-card px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-rose/60" />
            <div>
              <p className="text-sm text-text-muted mb-2">Age</p>
              <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-hide">
                {ages.map((a) => (
                  <button key={a} onClick={() => setAge(a)}
                    className={`shrink-0 w-9 h-9 rounded-button text-xs font-medium transition-all ${age === a ? "bg-rose text-white scale-110" : "bg-surface text-text-muted hover:text-text-primary border border-white/[0.06]"}`}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-text-muted mb-3">Personality Details</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {DETAIL_CARDS.map((d) => {
                  const Icon = d.icon;
                  const val = detailValues[d.key];
                  return (
                    <button key={d.key} onClick={() => setActivePersonalityCard(d.key)}
                      className="flex flex-col gap-1 p-3 rounded-card border border-white/[0.06] bg-surface hover:border-rose/40 transition-all text-left">
                      <Icon size={14} className="text-text-muted" />
                      <span className="text-[10px] text-text-muted">{d.label}</span>
                      <span className="text-xs text-text-primary truncate">{val || "Not set"}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <button onClick={() => setShowAdvanced(!showAdvanced)} className="flex items-center gap-1 text-sm text-text-muted hover:text-text-primary transition-colors">
              <ChevronDown size={14} className={`transition-transform ${showAdvanced ? "rotate-180" : ""}`} /> Advanced Details
            </button>
            {showAdvanced && (
              <div className="space-y-3">
                <textarea rows={3} value={greeting} onChange={(e) => setGreeting(e.target.value)} placeholder="Greeting message..."
                  className="w-full bg-surface border border-white/[0.06] rounded-card px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-rose/60 resize-none" />
                <textarea rows={3} value={scenario} onChange={(e) => setScenario(e.target.value)} placeholder="Scenario..."
                  className="w-full bg-surface border border-white/[0.06] rounded-card px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-rose/60 resize-none" />
              </div>
            )}
            {/* Bottom sheet */}
            {activePersonalityCard && (
              <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={() => setActivePersonalityCard(null)}>
                <div className="absolute inset-0 bg-black/60" />
                <div className="relative w-full max-w-lg bg-surface border-t border-white/[0.06] rounded-t-2xl p-4 pb-8 max-h-[60vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                  <div className="w-10 h-1 bg-white/10 rounded-full mx-auto mb-4" />
                  <p className="text-sm text-text-muted mb-3">{DETAIL_CARDS.find((d) => d.key === activePersonalityCard)?.label}</p>
                  <div className="space-y-1">
                    {DETAIL_CARDS.find((d) => d.key === activePersonalityCard)?.options.map((o) => {
                      const selected = detailValues[activePersonalityCard as DetailKey] === o;
                      return (
                        <button key={o} onClick={() => { detailSetters[activePersonalityCard as DetailKey](o); setActivePersonalityCard(null); }}
                          className={`w-full text-left px-4 py-2.5 rounded-button text-sm transition-all ${selected ? "bg-rose/10 text-rose" : "text-text-primary hover:bg-white/[0.03]"}`}>
                          {o}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 6 */}
        {step === 6 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-display text-2xl text-text-primary">Generate Your Character</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col items-center justify-center min-h-[280px]">
                {isGenerating && (
                  <div className="w-full space-y-3 text-center">
                    <p className="text-sm text-text-primary">Creating...</p>
                    <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                      <div className="h-full bg-rose rounded-full transition-all duration-500" style={{ width: `${genProgress}%` }} />
                    </div>
                    <p className="text-xs text-text-muted">{genStatus}</p>
                  </div>
                )}
                {avatarUrl && !isGenerating && (
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={avatarUrl} alt={name} className="w-full max-w-[240px] rounded-card border border-white/[0.06]" />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-3 rounded-b-card">
                      <p className="text-text-primary text-sm font-medium">{name || "Your Character"}, {age}</p>
                    </div>
                    <button onClick={generate} className="mt-3 flex items-center gap-1.5 text-xs text-text-muted hover:text-text-primary transition-colors mx-auto">
                      <RefreshCw size={12} /> Regenerate
                    </button>
                  </div>
                )}
                {!avatarUrl && !isGenerating && (
                  <button onClick={generate} className="px-6 py-3 rounded-button bg-rose text-white text-sm font-medium hover:bg-rose-hover transition-colors flex items-center gap-2">
                    <Sparkles size={14} /> Generate
                  </button>
                )}
              </div>
              <div className="bg-surface border border-white/[0.06] rounded-card p-4 space-y-2">
                <p className="text-xs text-text-muted mb-2 font-medium">Appearance</p>
                <div className="flex flex-wrap gap-1.5">
                  {[gender, style, ethnicity, skinTone, eyeColor, hairColor, hairStyle, bodyType, breastSize, buttSize].filter(Boolean).map((v) => (
                    <span key={v} className="px-2 py-0.5 text-[10px] rounded-full bg-white/[0.04] text-text-muted border border-white/[0.06]">{v}</span>
                  ))}
                </div>
                <p className="text-xs text-text-muted mt-3 mb-2 font-medium">Personality</p>
                <div className="space-y-1 text-xs">
                  <p className="text-text-primary">{name || "Unnamed"}, {age}</p>
                  {[personality, occupation, relationship, voice, hobby, fetish].filter(Boolean).map((v) => (
                    <span key={v} className="inline-block mr-1.5 px-2 py-0.5 rounded-full bg-white/[0.04] text-text-muted border border-white/[0.06]">{v}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom nav */}
        <div className="flex justify-end mt-10">
          {step < 6 && (
            <button onClick={() => canNext() && setStep(step + 1)} disabled={!canNext()}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-button text-sm font-medium transition-all ${canNext() ? "bg-rose text-white hover:bg-rose-hover" : "bg-rose/30 text-white/40 cursor-not-allowed"}`}>
              {step === 1 ? "Begin" : step === 5 ? "Next (5 coins)" : "Next"} <ArrowRight size={14} />
            </button>
          )}
          {step === 6 && avatarUrl && !isGenerating && (
            <div className="w-full space-y-4">
              {/* Public/Private toggle */}
              <div className="flex items-center justify-between px-4 py-3 rounded-card bg-surface border border-white/[0.06]">
                <div>
                  <p className="text-sm text-text-primary">{isPublic ? "Public" : "Private"}</p>
                  <p className="text-[10px] text-text-muted">{isPublic ? "Discoverable on explore page" : "Only you can see this character"}</p>
                </div>
                <button onClick={() => setIsPublic(!isPublic)}
                  className={`w-11 h-6 rounded-full relative transition-colors ${isPublic ? "bg-rose" : "bg-white/[0.08]"}`}>
                  <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${isPublic ? "right-0.5" : "left-0.5"}`} />
                </button>
              </div>
              <button onClick={() => setShowSuccess(true)}
                className="w-full py-3 rounded-button bg-rose text-white text-sm font-medium hover:bg-rose-hover transition-colors flex items-center justify-center gap-2">
                <Sparkles size={14} /> Bring Your AI To Life
              </button>
            </div>
          )}
        </div>
      </div>
      {showCoinModal && <NotEnoughCoinsModal needed={5} current={wallet.balance} onClose={() => setShowCoinModal(false)} />}
    </main>
  );
}
