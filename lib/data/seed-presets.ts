export interface Preset {
  id: string;
  name: string;
  category: string;
  thumbnailColor: string;
  promptFragment: string;
}

// ---------------------------------------------------------------------------
// POSES
// ---------------------------------------------------------------------------
export const posePresets: Preset[] = [
  // Solo
  { id: "pose-1", name: "Standing", category: "Solo", thumbnailColor: "#2A1F3D", promptFragment: "standing upright, full body, confident pose, facing camera" },
  { id: "pose-2", name: "Selfie", category: "Solo", thumbnailColor: "#1F2A3D", promptFragment: "taking selfie, smiling at phone camera, close-up" },
  { id: "pose-3", name: "Portrait", category: "Solo", thumbnailColor: "#3D1F2A", promptFragment: "head and shoulders portrait, direct eye contact, soft" },
  { id: "pose-4", name: "Lying", category: "Solo", thumbnailColor: "#2A3D1F", promptFragment: "lying on back, looking up, body stretched out" },
  { id: "pose-5", name: "Sleeping", category: "Solo", thumbnailColor: "#3D2A1F", promptFragment: "sleeping peacefully on side, eyes closed, serene expression" },
  { id: "pose-6", name: "Showering", category: "Solo", thumbnailColor: "#1F3D2A", promptFragment: "standing under shower, head tilted back, steam rising" },
  { id: "pose-7", name: "Bath", category: "Solo", thumbnailColor: "#2A1F2A", promptFragment: "relaxing in bathtub, partially submerged, bubbles around body" },
  { id: "pose-8", name: "Kneeling", category: "Solo", thumbnailColor: "#1F2A2A", promptFragment: "kneeling upright, hands resting on thighs, facing camera" },
  { id: "pose-9", name: "Yoga", category: "Solo", thumbnailColor: "#3D3D1F", promptFragment: "yoga pose, balanced athletic stance, graceful flexible form" },
  { id: "pose-10", name: "Dancing", category: "Solo", thumbnailColor: "#2A3D3D", promptFragment: "mid-dance, arms flowing, hair swinging, dynamic movement" },
  { id: "pose-11", name: "Walking Towards", category: "Solo", thumbnailColor: "#3D1F3D", promptFragment: "walking confidently toward camera, direct eye contact, stride" },
  { id: "pose-12", name: "Jogging", category: "Solo", thumbnailColor: "#1F3D3D", promptFragment: "jogging forward, athletic stride, hair bouncing, energetic motion" },
  { id: "pose-13", name: "POV Selfie", category: "Solo", thumbnailColor: "#2A2A1F", promptFragment: "first person POV selfie, extreme close-up, intimate angle" },
  { id: "pose-14", name: "Bent Over", category: "Solo", thumbnailColor: "#3D2A3D", promptFragment: "bent over forward, rear toward camera, looking back" },
  { id: "pose-15", name: "Pole Dancing", category: "Solo", thumbnailColor: "#1F2A1F", promptFragment: "gripping pole, body wrapped around, athletic sensual spin" },
  { id: "pose-16", name: "Removing Panties", category: "Solo", thumbnailColor: "#2A1F1F", promptFragment: "pulling panties down legs, bent forward, teasing strip" },
  { id: "pose-17", name: "Splits", category: "Solo", thumbnailColor: "#3D3D2A", promptFragment: "full splits on ground, legs stretched wide apart" },
  { id: "pose-18", name: "Eating", category: "Solo", thumbnailColor: "#1F1F2A", promptFragment: "eating sensually, food pressed to lips, flirtatious eyes" },
  { id: "pose-19", name: "Cuddling", category: "Solo", thumbnailColor: "#2A3D1F", promptFragment: "cuddling large pillow, wrapped cozy, gentle warm smile" },
  { id: "pose-20", name: "Hetero Cuddle", category: "Solo", thumbnailColor: "#3D1F1F", promptFragment: "cuddling male partner on couch, arms wrapped, intimate" },
  { id: "pose-21", name: "Squeeze N Moan", category: "Solo", thumbnailColor: "#1F3D1F", promptFragment: "squeezing own body, head back, mouth open, moaning" },

  // Suggestive
  { id: "pose-22", name: "Flashing", category: "Suggestive", thumbnailColor: "#2D1A3A", promptFragment: "lifting shirt to flash breasts, exposed midriff, mischievous" },
  { id: "pose-23", name: "Hand Bra", category: "Suggestive", thumbnailColor: "#1A2D3A", promptFragment: "covering bare breasts with hands, fingers spread, coy" },
  { id: "pose-24", name: "Downblouse", category: "Suggestive", thumbnailColor: "#3A1A2D", promptFragment: "bending forward, loose top, downblouse angle showing cleavage" },
  { id: "pose-25", name: "Upskirt", category: "Suggestive", thumbnailColor: "#2D3A1A", promptFragment: "low angle upskirt view, legs apart, panties visible" },
  { id: "pose-26", name: "All Fours", category: "Suggestive", thumbnailColor: "#3A2D1A", promptFragment: "on all fours, back arched low, crawling seductively" },
  { id: "pose-27", name: "Spread Legs", category: "Suggestive", thumbnailColor: "#1A3A2D", promptFragment: "lying back, legs wide open, exposed genitalia, inviting" },
  { id: "pose-28", name: "Spread Ass", category: "Suggestive", thumbnailColor: "#2D1A2D", promptFragment: "bent over spreading buttocks from behind, looking back" },
  { id: "pose-29", name: "Begging", category: "Suggestive", thumbnailColor: "#1A2D2D", promptFragment: "kneeling looking up, pleading expression, submissive wide eyes" },
  { id: "pose-30", name: "Stuck", category: "Suggestive", thumbnailColor: "#3A3A1A", promptFragment: "upper body stuck, lower body exposed, struggling helplessly" },
  { id: "pose-31", name: "Stuck Ass", category: "Suggestive", thumbnailColor: "#2D3A3A", promptFragment: "rear stuck through wall opening, legs kicking, exposed" },
  { id: "pose-32", name: "Jack O Pose Front", category: "Suggestive", thumbnailColor: "#3A1A3A", promptFragment: "jack-o pose front view, face down, rear raised" },
  { id: "pose-33", name: "Jack O Pose Rear", category: "Suggestive", thumbnailColor: "#1A3A3A", promptFragment: "jack-o pose rear view, face down, rear prominent" },
  { id: "pose-34", name: "Torso For Scale", category: "Suggestive", thumbnailColor: "#2D2D1A", promptFragment: "torso visible, object held against body for scale" },

  // Body Focus
  { id: "pose-35", name: "Boobs", category: "Body Focus", thumbnailColor: "#2B1C3C", promptFragment: "close-up chest, breasts with nipples exposed, front view" },
  { id: "pose-36", name: "Feet", category: "Body Focus", thumbnailColor: "#1C2B3C", promptFragment: "bare feet posed elegantly, toes pointed, soft lighting" },
  { id: "pose-37", name: "Feet Closeup", category: "Body Focus", thumbnailColor: "#3C1C2B", promptFragment: "extreme close-up bare feet, detailed toes and arched soles" },
  { id: "pose-38", name: "Ass", category: "Body Focus", thumbnailColor: "#2B3C1C", promptFragment: "rear view, round buttocks prominent, looking back seductively" },
  { id: "pose-39", name: "Vagina Closeup", category: "Body Focus", thumbnailColor: "#3C2B1C", promptFragment: "extreme close-up exposed vagina, legs spread wide, macro" },
  { id: "pose-40", name: "Kneeling From Behind", category: "Body Focus", thumbnailColor: "#1C3C2B", promptFragment: "kneeling viewed from behind, buttocks displayed, back arched" },
  { id: "pose-41", name: "Head For Scale", category: "Body Focus", thumbnailColor: "#2B1C2B", promptFragment: "head next to large object, dramatic size comparison shot" },
  { id: "pose-42", name: "Pussy", category: "Body Focus", thumbnailColor: "#1C2B2B", promptFragment: "frontal view exposed pussy, legs apart, full body" },

  // Oral
  { id: "pose-43", name: "Blowjob", category: "Oral", thumbnailColor: "#2C1D3B", promptFragment: "oral sex, kneeling, mouth on penis, looking up" },
  { id: "pose-44", name: "Deepthroat", category: "Oral", thumbnailColor: "#1D2C3B", promptFragment: "deepthroat oral, mouth fully on penis, eyes watering" },
  { id: "pose-45", name: "Blowjob Side", category: "Oral", thumbnailColor: "#3B1D2C", promptFragment: "side profile oral sex, cheek bulging, hand on shaft" },
  { id: "pose-46", name: "Face Fuck", category: "Oral", thumbnailColor: "#2C3B1D", promptFragment: "face fucked roughly, hands gripping head, mascara running" },
  { id: "pose-47", name: "Couch Blowjob", category: "Oral", thumbnailColor: "#3B2C1D", promptFragment: "kneeling between legs on couch, giving oral sex" },
  { id: "pose-48", name: "Squatting Blowjob", category: "Oral", thumbnailColor: "#1D3B2C", promptFragment: "squatting low giving oral, looking up at partner" },
  { id: "pose-49", name: "Licking Dick", category: "Oral", thumbnailColor: "#2C1D2C", promptFragment: "tongue extended, licking along penis shaft, sensual teasing" },
  { id: "pose-50", name: "Prone Blowjob", category: "Oral", thumbnailColor: "#1D2C2C", promptFragment: "lying face down giving oral, propped on elbows" },
  { id: "pose-51", name: "Double Blowjob", category: "Oral", thumbnailColor: "#3B3B1D", promptFragment: "two women kneeling, sharing oral, tongues touching shaft" },
  { id: "pose-52", name: "Cock On Head", category: "Oral", thumbnailColor: "#2C3B3B", promptFragment: "penis resting on head, humorous dramatic size comparison" },
  { id: "pose-53", name: "Dildo Blowjob", category: "Oral", thumbnailColor: "#3B1D3B", promptFragment: "performing oral on dildo, lips wrapped, eyes on camera" },
  { id: "pose-54", name: "POV Eating Out", category: "Oral", thumbnailColor: "#1D3B3B", promptFragment: "POV receiving oral, partner's head between spread thighs" },
  { id: "pose-55", name: "Face Sitting", category: "Oral", thumbnailColor: "#2C2C1D", promptFragment: "sitting on face, receiving oral sex, thighs straddling" },
  { id: "pose-56", name: "Glory Hole", category: "Oral", thumbnailColor: "#3B2C3B", promptFragment: "kneeling at glory hole, mouth open, approaching penis eagerly" },
  { id: "pose-57", name: "Under Table", category: "Oral", thumbnailColor: "#2C3B2C", promptFragment: "hidden under table giving oral sex, partially concealed" },
  { id: "pose-58", name: "Titfuck", category: "Oral", thumbnailColor: "#1D1D3B", promptFragment: "penis between pressed breasts, hands squeezing from sides" },
  { id: "pose-59", name: "Handjob", category: "Oral", thumbnailColor: "#3B1D1D", promptFragment: "hand wrapped around erect penis, firm grip stroking" },
  { id: "pose-60", name: "Footjob", category: "Oral", thumbnailColor: "#1D3B1D", promptFragment: "bare feet wrapped around penis shaft, toes gripping" },
  { id: "pose-61", name: "Butt Job", category: "Oral", thumbnailColor: "#2C2C3B", promptFragment: "penis sliding between buttocks, rear view close-up shot" },
  { id: "pose-62", name: "Nursing Handjob", category: "Oral", thumbnailColor: "#3B2C2C", promptFragment: "lying beside partner, gentle handjob while nursing tenderly" },

  // Intercourse
  { id: "pose-63", name: "Missionary", category: "Intercourse", thumbnailColor: "#2E1E3E", promptFragment: "missionary sex, lying back, legs spread, penetration deep" },
  { id: "pose-64", name: "Cowgirl", category: "Intercourse", thumbnailColor: "#1E2E3E", promptFragment: "cowgirl riding, woman on top, straddling, bouncing rhythmically" },
  { id: "pose-65", name: "Doggy Style", category: "Intercourse", thumbnailColor: "#3E1E2E", promptFragment: "doggy style from behind, arched back, rear view" },
  { id: "pose-66", name: "Standing Doggy", category: "Intercourse", thumbnailColor: "#2E3E1E", promptFragment: "bent over standing, penetrated from behind, bracing wall" },
  { id: "pose-67", name: "Doggy Style Front", category: "Intercourse", thumbnailColor: "#3E2E1E", promptFragment: "doggy style front view, face showing intense pleasure" },
  { id: "pose-68", name: "Reverse Cowgirl", category: "Intercourse", thumbnailColor: "#1E3E2E", promptFragment: "reverse cowgirl, facing away, riding, looking over shoulder" },
  { id: "pose-69", name: "Side Missionary", category: "Intercourse", thumbnailColor: "#2E1E2E", promptFragment: "missionary side profile, bodies intertwined, legs wrapped tight" },
  { id: "pose-70", name: "Full Nelson", category: "Intercourse", thumbnailColor: "#1E2E2E", promptFragment: "full nelson hold, arms locked, legs spread wide" },
  { id: "pose-71", name: "Pronebone", category: "Intercourse", thumbnailColor: "#3E3E1E", promptFragment: "lying face down, taken from behind, body pressed" },
  { id: "pose-72", name: "Seated Straddle", category: "Intercourse", thumbnailColor: "#2E3E3E", promptFragment: "straddling seated partner, face to face, intimate penetration" },
  { id: "pose-73", name: "Mating Press", category: "Intercourse", thumbnailColor: "#3E1E3E", promptFragment: "legs pushed back, deep mating press, partner above" },
  { id: "pose-74", name: "Standing Splits", category: "Intercourse", thumbnailColor: "#1E3E3E", promptFragment: "one leg raised high, standing split, penetrated vertically" },
  { id: "pose-75", name: "Spooning Sex", category: "Intercourse", thumbnailColor: "#2E2E1E", promptFragment: "spooning intercourse, penetrated from behind, intimate cuddle position" },
  { id: "pose-76", name: "Holding Legs", category: "Intercourse", thumbnailColor: "#3E2E3E", promptFragment: "legs held spread by partner, ankles gripped, deep missionary" },
  { id: "pose-77", name: "On Back", category: "Intercourse", thumbnailColor: "#2E3E2E", promptFragment: "lying back, legs raised high, partner standing, penetrating" },
  { id: "pose-78", name: "Fingering", category: "Intercourse", thumbnailColor: "#1E1E3E", promptFragment: "masturbating, fingers on genitalia, pleasured expression, legs spread" },
  { id: "pose-79", name: "Clone", category: "Intercourse", thumbnailColor: "#3E1E1E", promptFragment: "identical clone intimate together, mirror duplicate, self-pleasuring" },
  { id: "pose-80", name: "Pillow Humping", category: "Intercourse", thumbnailColor: "#1E3E1E", promptFragment: "straddling pillow, hips grinding down, clutching tightly, solo" },
  { id: "pose-81", name: "Ahegao Breeding", category: "Intercourse", thumbnailColor: "#2E2E3E", promptFragment: "ahegao face, eyes rolled back, tongue out, breeding" },

  // Anal
  { id: "pose-82", name: "Anal", category: "Anal", thumbnailColor: "#2F1F3F", promptFragment: "anal sex, rear penetration, arched back, gripping sheets" },
  { id: "pose-83", name: "Missionary Anal", category: "Anal", thumbnailColor: "#1F2F3F", promptFragment: "missionary anal penetration, legs pulled back, intense expression" },
  { id: "pose-84", name: "Anal Piledriver", category: "Anal", thumbnailColor: "#3F1F2F", promptFragment: "inverted piledriver anal, body folded, legs overhead, deep" },

  // Group
  { id: "pose-85", name: "Gangbang", category: "Group", thumbnailColor: "#2A1A3A", promptFragment: "gangbang, surrounded by multiple partners, center of attention" },
  { id: "pose-86", name: "Lesbian Kissing", category: "Group", thumbnailColor: "#1A2A3A", promptFragment: "two women kissing passionately, lips locked, tongues touching" },
  { id: "pose-87", name: "Lesbian Fingering", category: "Group", thumbnailColor: "#3A1A2A", promptFragment: "woman fingering another woman's pussy, intimate close contact" },
  { id: "pose-88", name: "Lesbian Oral", category: "Group", thumbnailColor: "#2A3A1A", promptFragment: "woman performing oral on another, head between spread thighs" },
  { id: "pose-89", name: "Lesbian 69", category: "Group", thumbnailColor: "#3A2A1A", promptFragment: "two women sixty-nine position, simultaneous oral, bodies aligned" },
  { id: "pose-90", name: "Scissoring", category: "Group", thumbnailColor: "#1A3A2A", promptFragment: "two women scissoring, legs interlocked, grinding pussies together" },
  { id: "pose-91", name: "Lesbian Riding", category: "Group", thumbnailColor: "#2A1A2A", promptFragment: "woman riding other's face, straddling, dominant face sitting" },
  { id: "pose-92", name: "Lesbian Orgy", category: "Group", thumbnailColor: "#1A2A2A", promptFragment: "multiple women lesbian orgy, intertwined naked bodies, various acts" },
  { id: "pose-93", name: "Lesbian Pegging", category: "Group", thumbnailColor: "#3A3A1A", promptFragment: "strap-on pegging from behind, gripping hips, thrusting dominantly" },
  { id: "pose-94", name: "Lesbian Sandwich", category: "Group", thumbnailColor: "#2A3A3A", promptFragment: "woman sandwiched between two others, triple body embrace" },
  { id: "pose-95", name: "Eiffel Tower Side", category: "Group", thumbnailColor: "#3A1A3A", promptFragment: "eiffel tower threesome, side view, oral while penetrated" },
  { id: "pose-96", name: "Eiffel Tower Standing", category: "Group", thumbnailColor: "#1A3A3A", promptFragment: "standing eiffel tower, upright between two men, penetrated" },
  { id: "pose-97", name: "Female Eiffel Tower", category: "Group", thumbnailColor: "#2A2A1A", promptFragment: "female eiffel tower, two women servicing one man" },
  { id: "pose-98", name: "MFM Blowjob", category: "Group", thumbnailColor: "#3A2A3A", promptFragment: "woman giving oral to two men, alternating between penises" },
  { id: "pose-99", name: "MFM Handjob", category: "Group", thumbnailColor: "#2A3A2A", promptFragment: "woman stroking two penises simultaneously, one in each hand" },
  { id: "pose-100", name: "Threesome Doggystyle", category: "Group", thumbnailColor: "#1A1A3A", promptFragment: "threesome doggy, penetrated from behind while giving oral" },
  { id: "pose-101", name: "Threesome Missionary", category: "Group", thumbnailColor: "#3A1A1A", promptFragment: "threesome missionary, one on back penetrated, third joining" },
  { id: "pose-102", name: "Double Penetration", category: "Group", thumbnailColor: "#1A3A1A", promptFragment: "double penetration, vaginal and anal simultaneously, sandwiched between" },

  // BDSM
  { id: "pose-103", name: "Pillory", category: "BDSM", thumbnailColor: "#2D1B3D", promptFragment: "locked in wooden pillory, head and hands trapped" },
  { id: "pose-104", name: "Suspended", category: "BDSM", thumbnailColor: "#1B2D3D", promptFragment: "suspended by shibari rope bondage, hanging helplessly midair" },
  { id: "pose-105", name: "Suspended Pussy", category: "BDSM", thumbnailColor: "#3D1B2D", promptFragment: "suspended upside down, legs spread, exposed pussy, bondage" },
  { id: "pose-106", name: "Handcuffs", category: "BDSM", thumbnailColor: "#2D3D1B", promptFragment: "wrists bound with handcuffs behind back, helplessly restrained" },
  { id: "pose-107", name: "Spreader Bar", category: "BDSM", thumbnailColor: "#3D2D1B", promptFragment: "ankles locked in spreader bar, legs forced wide" },
  { id: "pose-108", name: "Swing", category: "BDSM", thumbnailColor: "#1B3D2D", promptFragment: "suspended in sex swing, legs in stirrups, spread" },
  { id: "pose-109", name: "Leash", category: "BDSM", thumbnailColor: "#2D1B2D", promptFragment: "collar and leash, pulled forward, kneeling, submissive posture" },
  { id: "pose-110", name: "Blindfolded", category: "BDSM", thumbnailColor: "#1B2D2D", promptFragment: "silk blindfold over eyes, lips parted, anticipating touch" },
  { id: "pose-111", name: "Gagged", category: "BDSM", thumbnailColor: "#3D3D1B", promptFragment: "ball gag strapped in mouth, drooling, eyes wide" },
  { id: "pose-112", name: "Butt Plug", category: "BDSM", thumbnailColor: "#2D3D3D", promptFragment: "bent over showing jeweled butt plug inserted, looking back" },
  { id: "pose-113", name: "Pegging", category: "BDSM", thumbnailColor: "#3D1B3D", promptFragment: "wearing strap-on, pegging male partner from behind, thrusting" },

  // Aftermath
  { id: "pose-114", name: "Cum on Body", category: "Aftermath", thumbnailColor: "#2C1C3C", promptFragment: "covered in cum on chest and stomach, lying satisfied" },
  { id: "pose-115", name: "Creampie", category: "Aftermath", thumbnailColor: "#1C2C3C", promptFragment: "creampie dripping from pussy, legs spread, close-up oozing" },
  { id: "pose-116", name: "Bukkake", category: "Aftermath", thumbnailColor: "#3C1C2C", promptFragment: "kneeling, face and body drenched in cum, bukkake" },
  { id: "pose-117", name: "Cumshot", category: "Aftermath", thumbnailColor: "#2C3C1C", promptFragment: "cumshot on face, mouth open, tongue out receiving" },
  { id: "pose-118", name: "Cumshot Sideview", category: "Aftermath", thumbnailColor: "#3C2C1C", promptFragment: "side profile cumshot landing on face, mouth open" },
  { id: "pose-119", name: "Cumshot Doggystyle", category: "Aftermath", thumbnailColor: "#1C3C2C", promptFragment: "cumshot on back and ass, doggy position, pulling out" },
  { id: "pose-120", name: "Cumshot Missionary", category: "Aftermath", thumbnailColor: "#2C1C2C", promptFragment: "cumshot on stomach and breasts, missionary, pulling out" },
  { id: "pose-121", name: "Squirting", category: "Aftermath", thumbnailColor: "#1C2C2C", promptFragment: "squirting orgasm, fluid spraying, intense pleasure, legs shaking" },

  // Couple
  { id: "pose-122", name: "Dildo", category: "Couple", thumbnailColor: "#2E1E3A", promptFragment: "inserting dildo into pussy, eyes closed, self-pleasuring solo" },
  { id: "pose-123", name: "Dragon Dildo", category: "Couple", thumbnailColor: "#1E2E3A", promptFragment: "oversized fantasy dragon dildo, textured ridges, struggling insertion" },
  { id: "pose-124", name: "Dildo From Below", category: "Couple", thumbnailColor: "#3A1E2E", promptFragment: "riding floor-mounted dildo, squatting down, low angle view" },
  { id: "pose-125", name: "Tentacles", category: "Couple", thumbnailColor: "#2E3A1E", promptFragment: "wrapped by slimy tentacles, restraining body, penetrating, fantasy" },
];

// ---------------------------------------------------------------------------
// ACTIONS
// ---------------------------------------------------------------------------
export const actionPresets: Preset[] = [
  // Penetration
  { id: "act-1", name: "POV Missionary", category: "Penetration", thumbnailColor: "#2A1F3D", promptFragment: "POV missionary, looking down at partner, penetrating deeply" },
  { id: "act-2", name: "Cowgirl", category: "Penetration", thumbnailColor: "#1F2A3D", promptFragment: "cowgirl riding, bouncing up and down rhythmically, moaning" },
  { id: "act-3", name: "Doggy Style", category: "Penetration", thumbnailColor: "#3D1F2A", promptFragment: "doggy style thrusting from behind, gripping waist tightly" },
  { id: "act-4", name: "Anal", category: "Penetration", thumbnailColor: "#2A3D1F", promptFragment: "anal penetration from behind, gripping hips, deep thrusting" },
  { id: "act-5", name: "Standing Doggy", category: "Penetration", thumbnailColor: "#3D2A1F", promptFragment: "standing doggy, bent over counter, thrusting from behind" },
  { id: "act-6", name: "Reverse Cowgirl", category: "Penetration", thumbnailColor: "#1F3D2A", promptFragment: "reverse cowgirl riding, facing away, bouncing on penis" },
  { id: "act-7", name: "Prone Bone", category: "Penetration", thumbnailColor: "#2A1F2A", promptFragment: "prone bone, face down flat, penetrated from behind" },
  { id: "act-8", name: "Side Missionary", category: "Penetration", thumbnailColor: "#1F2A2A", promptFragment: "side view missionary sex, bodies moving rhythmically, intertwined" },
  { id: "act-9", name: "Cowgirl Bounce-Fest", category: "Penetration", thumbnailColor: "#3D3D1F", promptFragment: "energetic fast cowgirl bouncing, breasts bouncing, aggressive riding" },
  { id: "act-10", name: "Side View Cowgirl", category: "Penetration", thumbnailColor: "#2A3D3D", promptFragment: "cowgirl side profile, full body visible, rhythmic bouncing" },
  { id: "act-11", name: "Assertive Cowgirl", category: "Penetration", thumbnailColor: "#3D1F3D", promptFragment: "dominant cowgirl, pinning partner down, controlling penetration pace" },
  { id: "act-12", name: "Mating Press", category: "Penetration", thumbnailColor: "#1F3D3D", promptFragment: "deep mating press, legs pushed back, heavy deep thrusting" },

  // Oral
  { id: "act-13", name: "Blowjob", category: "Oral", thumbnailColor: "#2D1A3A", promptFragment: "oral sex, head bobbing on penis, rhythmic sucking" },
  { id: "act-14", name: "Deep Throat", category: "Oral", thumbnailColor: "#1A2D3A", promptFragment: "deepthroating fully, penis deep in throat, eyes watering" },
  { id: "act-15", name: "Blowjob Side View", category: "Oral", thumbnailColor: "#3A1A2D", promptFragment: "side angle blowjob, cheek bulging, head moving rhythmically" },
  { id: "act-16", name: "Titjob", category: "Oral", thumbnailColor: "#2D3A1A", promptFragment: "penis sliding between pressed breasts, rhythmic thrusting titjob" },
  { id: "act-17", name: "Double Blowjob", category: "Oral", thumbnailColor: "#3A2D1A", promptFragment: "two women sharing penis, licking both sides simultaneously" },
  { id: "act-18", name: "Titjob-Handjob Hybrid", category: "Oral", thumbnailColor: "#1A3A2D", promptFragment: "combined titjob and handjob, mixed stroking technique together" },
  { id: "act-19", name: "Blowjob Under Table", category: "Oral", thumbnailColor: "#2D1A2D", promptFragment: "secret blowjob hidden under table, sneaky discreet oral" },
  { id: "act-20", name: "Glory Hole", category: "Oral", thumbnailColor: "#1A2D2D", promptFragment: "servicing penis through glory hole wall, anonymous oral" },
  { id: "act-21", name: "Cheek Fuck", category: "Oral", thumbnailColor: "#3A3A1A", promptFragment: "penis pressed against cheek, visible bulge, side profile" },

  // Cumshot
  { id: "act-22", name: "Cumshot", category: "Cumshot", thumbnailColor: "#2B1C3C", promptFragment: "cumshot facial, mouth open, tongue extended, receiving load" },
  { id: "act-23", name: "Missionary Cumshot", category: "Cumshot", thumbnailColor: "#1C2B3C", promptFragment: "pulling out missionary, cumshot spraying on stomach and breasts" },
  { id: "act-24", name: "Orgasm", category: "Cumshot", thumbnailColor: "#3C1C2B", promptFragment: "intense female orgasm, body shaking, eyes rolling back" },

  // Handjob
  { id: "act-25", name: "Handjob", category: "Handjob", thumbnailColor: "#2C1D3B", promptFragment: "handjob, firm stroking penis, hand sliding up down" },
  { id: "act-26", name: "MFM Handjob", category: "Handjob", thumbnailColor: "#1D2C3B", promptFragment: "stroking two penises simultaneously, one in each hand" },

  // Masturbation
  { id: "act-27", name: "Female Masturbation", category: "Masturbation", thumbnailColor: "#3B1D2C", promptFragment: "female masturbation, fingers rubbing pussy, circular motions" },
  { id: "act-28", name: "Dildo Ride", category: "Masturbation", thumbnailColor: "#2C3B1D", promptFragment: "riding mounted dildo, bouncing up and down, solo" },
  { id: "act-29", name: "Hand in Panties", category: "Masturbation", thumbnailColor: "#3B2C1D", promptFragment: "hand inside panties touching pussy, biting lip secretly" },

  // Tease
  { id: "act-30", name: "Twerk", category: "Tease", thumbnailColor: "#1D3B2C", promptFragment: "twerking, shaking bare butt, rhythmic bouncing cheeks" },
  { id: "act-31", name: "Titty Drop", category: "Tease", thumbnailColor: "#2C1D2C", promptFragment: "lifting shirt, dramatic titty drop, breasts bouncing free" },
  { id: "act-32", name: "Begging", category: "Tease", thumbnailColor: "#1D2C2C", promptFragment: "kneeling begging submissively, hands clasped, desperate pleading eyes" },
  { id: "act-33", name: "All Fours", category: "Tease", thumbnailColor: "#3B3B1D", promptFragment: "crawling on all fours toward camera, predatory stalking" },
  { id: "act-34", name: "Panty Teasing", category: "Tease", thumbnailColor: "#2C3B3B", promptFragment: "pulling panties aside slowly, revealing pussy underneath, teasing" },
  { id: "act-35", name: "Come Here Baby", category: "Tease", thumbnailColor: "#3B1D3B", promptFragment: "beckoning come hither gesture, seductive inviting finger curl" },
  { id: "act-36", name: "Posing Nude", category: "Tease", thumbnailColor: "#1D3B3B", promptFragment: "posing fully nude, breasts and body on display" },
  { id: "act-37", name: "Bouncy Forward Bends", category: "Tease", thumbnailColor: "#2C2C1D", promptFragment: "bending forward repeatedly, breasts swinging heavily, bouncing playfully" },
  { id: "act-38", name: "Assume Position", category: "Tease", thumbnailColor: "#3B2C3B", promptFragment: "lowering to knees on command, presenting body obediently" },
  { id: "act-39", name: "Seductive Turns", category: "Tease", thumbnailColor: "#2C3B2C", promptFragment: "turning slowly, showing all angles, seductive rotating display" },

  // Flirty
  { id: "act-40", name: "Flirting", category: "Flirty", thumbnailColor: "#2E1E3E", promptFragment: "flirting playfully, shy smile, twirling hair, coy glances" },
  { id: "act-41", name: "Blowing Kiss", category: "Flirty", thumbnailColor: "#1E2E3E", promptFragment: "blowing kiss toward camera, puckered lips, playful wink" },
  { id: "act-42", name: "Hands Through Hair", category: "Flirty", thumbnailColor: "#3E1E2E", promptFragment: "running hands through hair sensually, head tilted back" },
  { id: "act-43", name: "Glass Kiss", category: "Flirty", thumbnailColor: "#2E3E1E", promptFragment: "pressing lips against glass, squished flat, foggy breath" },

  // Dance
  { id: "act-44", name: "Dancing", category: "Dance", thumbnailColor: "#3E2E1E", promptFragment: "sensual dancing, body flowing, arms raised, hips swaying" },
  { id: "act-45", name: "Hip Sway", category: "Dance", thumbnailColor: "#1E3E2E", promptFragment: "slow exaggerated hip swaying, hands on hips, sensual" },
  { id: "act-46", name: "Groove Flow", category: "Dance", thumbnailColor: "#2E1E2E", promptFragment: "smooth groove dancing, fluid body isolations, effortless rhythm" },
  { id: "act-47", name: "Body Wave", category: "Dance", thumbnailColor: "#1E2E2E", promptFragment: "slow full body wave, rippling from chest to hips" },
  { id: "act-48", name: "Rhythm Pulse", category: "Dance", thumbnailColor: "#3E3E1E", promptFragment: "pulsing to beat, subtle body bouncing, casual chill" },

  // Expression
  { id: "act-49", name: "Ahegao Face", category: "Expression", thumbnailColor: "#2E3E3E", promptFragment: "ahegao face, eyes rolled back, tongue out, cross-eyed" },

  // Fetish
  { id: "act-50", name: "Feet", category: "Fetish", thumbnailColor: "#3E1E3E", promptFragment: "showing bare feet seductively, wiggling toes, arching soles" },
  { id: "act-51", name: "Bouncing Boobs", category: "Fetish", thumbnailColor: "#1E3E3E", promptFragment: "bouncing bare breasts up and down, heavy jiggling" },
  { id: "act-52", name: "Fondled", category: "Fetish", thumbnailColor: "#2E2E1E", promptFragment: "fondled by unseen hands, groping breasts, cupping squeezing" },
  { id: "act-53", name: "Massage Tits", category: "Fetish", thumbnailColor: "#3E2E3E", promptFragment: "massaging own bare breasts, circular motion, oiled skin" },
  { id: "act-54", name: "Slapping Breasts", category: "Fetish", thumbnailColor: "#2E3E2E", promptFragment: "slapping own bare breasts, bouncing on impact, red" },
  { id: "act-55", name: "Small Penis Humiliation", category: "Fetish", thumbnailColor: "#1E1E3E", promptFragment: "laughing mockingly, pinched fingers, humiliating condescending smirk gesture" },

  // Kink
  { id: "act-56", name: "Spanking", category: "Kink", thumbnailColor: "#3E1E1E", promptFragment: "spanked on bare bottom, red handprint, yelping surprised" },

  // Lesbian
  { id: "act-57", name: "Lesbian Kissing", category: "Lesbian", thumbnailColor: "#1E3E1E", promptFragment: "two women kissing deeply, tongues visible, passionate embrace" },
  { id: "act-58", name: "Lesbian Orgy", category: "Lesbian", thumbnailColor: "#2E2E3E", promptFragment: "multiple women lesbian orgy, intertwined naked, pleasuring each" },

  // Group
  { id: "act-59", name: "Gangbang", category: "Group", thumbnailColor: "#3E2E2E", promptFragment: "gangbang, multiple men taking turns, overwhelmed with pleasure" },

  // Lifestyle
  { id: "act-60", name: "Walking", category: "Lifestyle", thumbnailColor: "#2F1F3F", promptFragment: "walking naturally, confident stride, full body, casual motion" },
  { id: "act-61", name: "Showering", category: "Lifestyle", thumbnailColor: "#1F2F3F", promptFragment: "showering, water cascading over naked body, soap suds" },
  { id: "act-62", name: "Eating", category: "Lifestyle", thumbnailColor: "#3F1F2F", promptFragment: "eating sensually, food slowly to parted lips, flirtatious" },
  { id: "act-63", name: "Bouncy Walk", category: "Lifestyle", thumbnailColor: "#2F3F1F", promptFragment: "bouncy walk, breasts and hair bouncing, energetic stride" },

  // Romance
  { id: "act-64", name: "Cuddling", category: "Romance", thumbnailColor: "#3F2F1F", promptFragment: "cuddling intimately, wrapped in arms, warm loving embrace" },
];

// ---------------------------------------------------------------------------
// BACKGROUNDS
// ---------------------------------------------------------------------------
export const backgroundPresets: Preset[] = [
  // Indoor
  { id: "bg-1", name: "Bedroom", category: "Indoor", thumbnailColor: "#2A1F3D", promptFragment: "luxurious bedroom, soft warm lighting, silk sheets, bed" },
  { id: "bg-2", name: "Living Room", category: "Indoor", thumbnailColor: "#1F2A3D", promptFragment: "modern living room, plush sofa, warm ambient lamp" },
  { id: "bg-3", name: "Hotel", category: "Indoor", thumbnailColor: "#3D1F2A", promptFragment: "luxury hotel suite, king bed, crisp white sheets" },
  { id: "bg-4", name: "Casting Couch", category: "Indoor", thumbnailColor: "#2A3D1F", promptFragment: "black leather casting couch, white walls, camera tripod" },
  { id: "bg-5", name: "Office", category: "Indoor", thumbnailColor: "#3D2A1F", promptFragment: "corporate office, large desk, leather chair, dim blinds" },
  { id: "bg-6", name: "College Classroom", category: "Indoor", thumbnailColor: "#1F3D2A", promptFragment: "college classroom, rows of desks, chalkboard, fluorescent lights" },
  { id: "bg-7", name: "Kitchen", category: "Indoor", thumbnailColor: "#2A1F2A", promptFragment: "modern kitchen, granite countertops, stainless steel, bright daylight" },
  { id: "bg-8", name: "Studio", category: "Indoor", thumbnailColor: "#1F2A2A", promptFragment: "photography studio, clean white backdrop, softbox studio lights" },
  { id: "bg-9", name: "Nighttime Living Room", category: "Indoor", thumbnailColor: "#3D3D1F", promptFragment: "living room at night, TV glow, flickering candles" },
  { id: "bg-10", name: "Recording", category: "Indoor", thumbnailColor: "#2A3D3D", promptFragment: "recording studio, microphone, mixing console, soundproofed padded walls" },
  { id: "bg-11", name: "Gym", category: "Indoor", thumbnailColor: "#3D1F3D", promptFragment: "indoor gym, weight racks, exercise machines, bright overhead" },
  { id: "bg-12", name: "Locker Room", category: "Indoor", thumbnailColor: "#1F3D3D", promptFragment: "locker room, metal lockers, wooden benches, humid steam" },
  { id: "bg-13", name: "Prison", category: "Indoor", thumbnailColor: "#2A2A1F", promptFragment: "prison cell, iron bars, concrete walls, dim harsh" },
  { id: "bg-14", name: "Car Backseat", category: "Indoor", thumbnailColor: "#3D2A3D", promptFragment: "car backseat, leather seats, steamed windows, parking lot" },
  { id: "bg-15", name: "Car", category: "Indoor", thumbnailColor: "#2A3D2A", promptFragment: "car front seat, dashboard visible, parked at scenic overlook" },
  { id: "bg-16", name: "Library", category: "Indoor", thumbnailColor: "#1F1F3D", promptFragment: "grand library, tall wooden bookshelves, reading lamps, quiet" },
  { id: "bg-17", name: "Laboratory", category: "Indoor", thumbnailColor: "#3D1F1F", promptFragment: "science laboratory, beakers, glowing chemicals, stainless steel tables" },
  { id: "bg-18", name: "Hospital", category: "Indoor", thumbnailColor: "#1F3D1F", promptFragment: "hospital room, medical bed, IV drip, sterile white" },
  { id: "bg-19", name: "Tent", category: "Indoor", thumbnailColor: "#2A2A3D", promptFragment: "cozy camping tent, sleeping bags, warm lantern glow" },
  { id: "bg-20", name: "Hippie Tent", category: "Indoor", thumbnailColor: "#3D2A2A", promptFragment: "bohemian hippie tent, colorful tapestries, cushions, fairy lights" },
  { id: "bg-21", name: "Change Room", category: "Indoor", thumbnailColor: "#2A3D2A", promptFragment: "clothing store changing room, full mirror, curtain drawn" },
  { id: "bg-22", name: "Bar Restroom", category: "Indoor", thumbnailColor: "#1A2A3D", promptFragment: "dingy bar restroom, graffiti walls, flickering fluorescent harsh" },
  { id: "bg-23", name: "Dining Room", category: "Indoor", thumbnailColor: "#3D1A2A", promptFragment: "elegant dining room, candelabras, fine china, crystal glasses" },
  { id: "bg-24", name: "Cozy Room", category: "Indoor", thumbnailColor: "#2A3D1A", promptFragment: "cozy room, string lights, soft blankets, warm lamp" },
  { id: "bg-25", name: "Shower", category: "Indoor", thumbnailColor: "#3D2A1A", promptFragment: "tiled shower stall, glass door, water streaming, rising steam" },
  { id: "bg-26", name: "Japanese Bedroom", category: "Indoor", thumbnailColor: "#1A3D2A", promptFragment: "Japanese bedroom, tatami mats, futon, shoji paper doors" },
  { id: "bg-27", name: "Hot Spring", category: "Indoor", thumbnailColor: "#2A1A2A", promptFragment: "hot spring onsen, steaming mineral water, bamboo fence" },
  { id: "bg-28", name: "Confessional Booth", category: "Indoor", thumbnailColor: "#1A2A2A", promptFragment: "dark wooden confessional booth, latticed screen, dim candlelight" },
  { id: "bg-29", name: "Garden Shower", category: "Indoor", thumbnailColor: "#3D3D1A", promptFragment: "outdoor garden shower, tropical plants surrounding, water cascading" },
  { id: "bg-30", name: "Nighttime House Party", category: "Indoor", thumbnailColor: "#2A3D3D", promptFragment: "crowded house party at night, colored lights, loud" },
  { id: "bg-31", name: "Penthouse Shower Night", category: "Indoor", thumbnailColor: "#3D1A3D", promptFragment: "luxury penthouse glass shower at night, city lights" },
  { id: "bg-32", name: "Arabian Palace Throne Room", category: "Indoor", thumbnailColor: "#1A3D3D", promptFragment: "opulent Arabian palace throne room, golden pillars, silk" },
  { id: "bg-33", name: "Cheap Motel", category: "Indoor", thumbnailColor: "#2A2A1A", promptFragment: "run-down cheap motel room, flickering neon sign, gritty" },
  { id: "bg-34", name: "Viking Tavern", category: "Indoor", thumbnailColor: "#3D2A3D", promptFragment: "rustic Viking tavern, wooden beams, roaring fireplace, dim" },
  { id: "bg-35", name: "Old Library", category: "Indoor", thumbnailColor: "#2A3D2A", promptFragment: "ancient library, dusty leather-bound books, candlelight, cobwebs" },
  { id: "bg-36", name: "Saloon", category: "Indoor", thumbnailColor: "#1A1A3D", promptFragment: "old western saloon, swinging doors, wooden bar, dusty" },
  { id: "bg-37", name: "Workshop", category: "Indoor", thumbnailColor: "#3A1A1A", promptFragment: "craftsman workshop, wooden workbench, tools hanging, warm lantern" },

  // Urban
  { id: "bg-38", name: "City", category: "Urban", thumbnailColor: "#2D1A3A", promptFragment: "bustling city street, tall buildings, neon signs, urban" },
  { id: "bg-39", name: "Alley", category: "Urban", thumbnailColor: "#1A2D3A", promptFragment: "dark narrow urban alley, brick walls, dim streetlight" },
  { id: "bg-40", name: "Rooftop", category: "Urban", thumbnailColor: "#3A1A2D", promptFragment: "city rooftop at night, skyline panorama, twinkling lights" },
  { id: "bg-41", name: "Cyberpunk City", category: "Urban", thumbnailColor: "#2D3A1A", promptFragment: "neon-lit cyberpunk cityscape, holographic billboards, rain-slicked streets" },
  { id: "bg-42", name: "Skyscraper Roof", category: "Urban", thumbnailColor: "#3A2D1A", promptFragment: "skyscraper rooftop, panoramic city view, dramatic windy height" },
  { id: "bg-43", name: "Penthouse Balcony", category: "Urban", thumbnailColor: "#1A3A2D", promptFragment: "luxury penthouse balcony, overlooking city at night, modern" },
  { id: "bg-44", name: "Suburban Backyard", category: "Urban", thumbnailColor: "#2D1A2D", promptFragment: "quiet suburban backyard, green lawn, patio furniture, warm" },
  { id: "bg-45", name: "Wild West Town Day", category: "Urban", thumbnailColor: "#1A2D2D", promptFragment: "dusty wild west town, wooden buildings, tumbleweeds, high noon" },

  // Nature
  { id: "bg-46", name: "Beach", category: "Nature", thumbnailColor: "#2B1C3C", promptFragment: "tropical beach, clear blue water, palm trees, sunny" },
  { id: "bg-47", name: "Pool", category: "Nature", thumbnailColor: "#1C2B3C", promptFragment: "sparkling swimming pool, clear blue water, lounge chairs" },
  { id: "bg-48", name: "Forest", category: "Nature", thumbnailColor: "#3C1C2B", promptFragment: "dense green forest, tall trees, dappled sunlight filtering" },
  { id: "bg-49", name: "Garden", category: "Nature", thumbnailColor: "#2B3C1C", promptFragment: "beautiful garden, blooming flowers, stone pathway, peaceful sunlight" },
  { id: "bg-50", name: "Mountain", category: "Nature", thumbnailColor: "#3C2B1C", promptFragment: "majestic mountain landscape, snow-capped peaks, clear sky backdrop" },
  { id: "bg-51", name: "Desert", category: "Nature", thumbnailColor: "#1C3C2B", promptFragment: "vast desert, sand dunes, scorching sun, heat haze" },
  { id: "bg-52", name: "Ocean", category: "Nature", thumbnailColor: "#2B1C2B", promptFragment: "open ocean, deep blue water, gentle waves, endless horizon" },
  { id: "bg-53", name: "Underwater", category: "Nature", thumbnailColor: "#1C2B2B", promptFragment: "underwater coral reef, tropical fish, sunlight filtering down" },
  { id: "bg-54", name: "Snow", category: "Nature", thumbnailColor: "#3C3C1C", promptFragment: "snowy winter landscape, fresh white powder, bare trees" },
  { id: "bg-55", name: "Autumn", category: "Nature", thumbnailColor: "#2B3C3C", promptFragment: "autumn forest, red orange golden falling leaves, crisp" },
  { id: "bg-56", name: "Lake", category: "Nature", thumbnailColor: "#3C1C3C", promptFragment: "calm lake, mirror-like water, surrounded by trees, serene" },
  { id: "bg-57", name: "Nighttime Park", category: "Nature", thumbnailColor: "#1C3C3C", promptFragment: "park at night, lampposts casting warm pools of light" },
  { id: "bg-58", name: "Park", category: "Nature", thumbnailColor: "#2B2B1C", promptFragment: "sunny public park, green grass, walking paths, bright day" },
  { id: "bg-59", name: "Beach Campfire", category: "Nature", thumbnailColor: "#3C2B3C", promptFragment: "beach at night, crackling campfire, orange glow, starry" },
  { id: "bg-60", name: "Jungle", category: "Nature", thumbnailColor: "#2B3C2B", promptFragment: "thick tropical jungle, dense vegetation, vines, humid misty" },
  { id: "bg-61", name: "Flower Garden", category: "Nature", thumbnailColor: "#1C1C3C", promptFragment: "lush flower garden, colorful roses and lilies, vibrant" },
  { id: "bg-62", name: "Rolling Hills", category: "Nature", thumbnailColor: "#3C1C1C", promptFragment: "green rolling hills, gentle slopes, blue sky, pastoral" },
  { id: "bg-63", name: "Meadow", category: "Nature", thumbnailColor: "#1C3C1C", promptFragment: "wildflower meadow, tall grass swaying, golden hour sunlight" },
  { id: "bg-64", name: "Coastal Cliff", category: "Nature", thumbnailColor: "#2B2B3C", promptFragment: "dramatic coastal cliff, crashing ocean waves below, windswept" },
  { id: "bg-65", name: "Sakura Bloom", category: "Nature", thumbnailColor: "#3C2B2B", promptFragment: "sakura cherry blossom trees, pink petals floating, spring" },
  { id: "bg-66", name: "Deep Dark Forest", category: "Nature", thumbnailColor: "#2B3C2B", promptFragment: "deep dark forest, gnarled trees, thick fog, eerie" },
  { id: "bg-67", name: "Mountain Field", category: "Nature", thumbnailColor: "#1A2B3C", promptFragment: "open field, towering mountains backdrop, wildflowers, clear stream" },
  { id: "bg-68", name: "Waterfall Paradise", category: "Nature", thumbnailColor: "#3C1A2B", promptFragment: "stunning waterfall cascading into crystal pool, tropical rainbow mist" },
  { id: "bg-69", name: "Tropical Underwater", category: "Nature", thumbnailColor: "#2B3C1A", promptFragment: "vibrant tropical underwater reef, colorful coral, exotic fish" },
  { id: "bg-70", name: "Dreamland Spring", category: "Nature", thumbnailColor: "#3C2B1A", promptFragment: "magical dreamlike spring, impossibly green fields, pastel flowers" },
  { id: "bg-71", name: "Sand Castle", category: "Nature", thumbnailColor: "#1A3C2B", promptFragment: "giant elaborate sand castle on beach, golden warm sand" },

  // Entertainment
  { id: "bg-72", name: "Bar", category: "Entertainment", thumbnailColor: "#2C1D3B", promptFragment: "dimly lit bar, polished counter, bottles lined, neon" },
  { id: "bg-73", name: "Restaurant", category: "Entertainment", thumbnailColor: "#1D2C3B", promptFragment: "upscale restaurant, white tablecloths, candlelight, wine glasses" },
  { id: "bg-74", name: "Cafe", category: "Entertainment", thumbnailColor: "#3B1D2C", promptFragment: "cozy cafe, wooden tables, espresso machine, warm ambient" },
  { id: "bg-75", name: "Concert", category: "Entertainment", thumbnailColor: "#2C3B1D", promptFragment: "live concert venue, stage lights, massive crowd, lasers" },
  { id: "bg-76", name: "Arcade", category: "Entertainment", thumbnailColor: "#3B2C1D", promptFragment: "retro arcade, glowing game cabinets, neon lights, nostalgic" },
  { id: "bg-77", name: "Carnival", category: "Entertainment", thumbnailColor: "#1D3B2C", promptFragment: "colorful carnival fairground, ferris wheel, flashing lights, festive" },
  { id: "bg-78", name: "Nightclub", category: "Entertainment", thumbnailColor: "#2C1D2C", promptFragment: "dark nightclub, strobe lights, dance floor, laser fog" },
  { id: "bg-79", name: "Stadium", category: "Entertainment", thumbnailColor: "#1D2C2C", promptFragment: "massive sports stadium, green field, bright floodlights, crowd" },
  { id: "bg-80", name: "Tennis Court", category: "Entertainment", thumbnailColor: "#3B3B1D", promptFragment: "outdoor tennis court, green surface, white lines, bright sun" },
  { id: "bg-81", name: "Magazine", category: "Entertainment", thumbnailColor: "#2C3B3B", promptFragment: "magazine photoshoot set, white backdrop, professional studio lighting" },
  { id: "bg-82", name: "Crowd", category: "Entertainment", thumbnailColor: "#3B1D3B", promptFragment: "dense outdoor event crowd, blurred faces background, bustling" },
  { id: "bg-83", name: "Romantic Balcony Sunset", category: "Entertainment", thumbnailColor: "#1D3B3B", promptFragment: "romantic balcony overlooking ocean, golden sunset, wine glasses" },
  { id: "bg-84", name: "Moonlit Balcony", category: "Entertainment", thumbnailColor: "#2C2C1D", promptFragment: "elegant balcony bathed in moonlight, stars visible, romantic" },

  // Special
  { id: "bg-85", name: "Space", category: "Special", thumbnailColor: "#2E1E3E", promptFragment: "outer space, stars and nebulae, floating weightlessly, cosmic" },
  { id: "bg-86", name: "Space Station", category: "Special", thumbnailColor: "#1E2E3E", promptFragment: "space station interior, metal panels, consoles, zero gravity" },
  { id: "bg-87", name: "Castle", category: "Special", thumbnailColor: "#3E1E2E", promptFragment: "grand medieval castle interior, stone walls, tapestries, torchlight" },
  { id: "bg-88", name: "Nighttime Castle", category: "Special", thumbnailColor: "#2E3E1E", promptFragment: "dark medieval castle at night, moonlit towers, gothic" },
  { id: "bg-89", name: "Pirate Ship", category: "Special", thumbnailColor: "#3E2E1E", promptFragment: "wooden pirate ship deck, masts and sails, open ocean" },
  { id: "bg-90", name: "Alchemy", category: "Special", thumbnailColor: "#1E3E2E", promptFragment: "alchemist workshop, bubbling potions, ancient tomes, glowing vials" },
  { id: "bg-91", name: "Medieval Village", category: "Special", thumbnailColor: "#2E1E2E", promptFragment: "medieval village, thatched cottages, cobblestone streets, market stalls" },
  { id: "bg-92", name: "Torri Gate Shrine", category: "Special", thumbnailColor: "#1E2E2E", promptFragment: "Japanese Shinto shrine, red torii gate, stone lanterns" },
  { id: "bg-93", name: "Ancient Temple Corridor", category: "Special", thumbnailColor: "#3E3E1E", promptFragment: "ancient stone temple corridor, carved pillars, dusty reliefs" },
  { id: "bg-94", name: "Futuristic City", category: "Special", thumbnailColor: "#2E3E3E", promptFragment: "gleaming futuristic city, flying vehicles, holographic displays, chrome" },
  { id: "bg-95", name: "Graveyard", category: "Special", thumbnailColor: "#3E1E3E", promptFragment: "spooky graveyard at night, tombstones, fog, full moon" },
  { id: "bg-96", name: "Airplane", category: "Special", thumbnailColor: "#1E3E3E", promptFragment: "airplane cabin interior, rows of seats, oval windows" },
  { id: "bg-97", name: "Bus", category: "Special", thumbnailColor: "#2E2E1E", promptFragment: "public bus interior, empty seats, city passing outside windows" },
  { id: "bg-98", name: "Train", category: "Special", thumbnailColor: "#3E2E3E", promptFragment: "vintage train compartment, plush seats, countryside rushing past" },
  { id: "bg-99", name: "Yacht", category: "Special", thumbnailColor: "#2E3E2E", promptFragment: "luxury yacht deck, open ocean, champagne, sparkling blue" },

  // Effects
  { id: "bg-100", name: "Dreamland", category: "Effects", thumbnailColor: "#2F1F3F", promptFragment: "surreal dreamlike fantasy landscape, floating islands, ethereal glow" },
  { id: "bg-101", name: "Crystal Cave", category: "Effects", thumbnailColor: "#1F2F3F", promptFragment: "crystal cave, glowing gemstone formations, prismatic light underground" },
];

// ---------------------------------------------------------------------------
// OUTFITS
// ---------------------------------------------------------------------------
export const outfitPresets: Preset[] = [
  // Minimal
  { id: "outfit-1", name: "Naked", category: "Minimal", thumbnailColor: "#2A1F3D", promptFragment: "completely naked, exposed breasts with nipples, exposed genitalia" },
  { id: "outfit-2", name: "Oiled Up", category: "Minimal", thumbnailColor: "#1F2A3D", promptFragment: "naked oiled glistening skin, exposed everything, wet shiny" },
  { id: "outfit-3", name: "Tanlines", category: "Minimal", thumbnailColor: "#3D1F2A", promptFragment: "nude visible bikini tan lines, contrasting pale tanned skin" },
  { id: "outfit-4", name: "Topless", category: "Minimal", thumbnailColor: "#2A3D1F", promptFragment: "topless, exposed breasts and nipples, wearing only panties" },
  { id: "outfit-5", name: "Towel", category: "Minimal", thumbnailColor: "#3D2A1F", promptFragment: "wrapped in white towel, loosely held, slipping off" },
  { id: "outfit-6", name: "Pasties", category: "Minimal", thumbnailColor: "#1F3D2A", promptFragment: "wearing only decorative pasties over nipples, sparkling star-shaped" },
  { id: "outfit-7", name: "Body Paint", category: "Minimal", thumbnailColor: "#2A1F2A", promptFragment: "artistic body paint on bare nude skin, colorful patterns" },
  { id: "outfit-8", name: "Wrapped", category: "Minimal", thumbnailColor: "#1F2A2A", promptFragment: "body wrapped in sheer fabric, clinging tightly, see-through" },
  { id: "outfit-9", name: "Leaf", category: "Minimal", thumbnailColor: "#3D3D1F", promptFragment: "leaves strategically covering genitalia and nipples, Eve-like natural" },
  { id: "outfit-10", name: "Ribbon", category: "Minimal", thumbnailColor: "#2A3D3D", promptFragment: "nude body wrapped with satin ribbon, bow on top" },
  { id: "outfit-11", name: "Dirty", category: "Minimal", thumbnailColor: "#3D1F3D", promptFragment: "naked skin covered in dirt, sweaty messy, mud-splattered" },
  { id: "outfit-12", name: "Exposed", category: "Minimal", thumbnailColor: "#1F3D3D", promptFragment: "fully exposed, no clothing, breasts and genitalia visible" },
  { id: "outfit-13", name: "No Bottom", category: "Minimal", thumbnailColor: "#2A2A1F", promptFragment: "wearing top only, bare from waist down, exposed genitalia" },

  // Underwear
  { id: "outfit-14", name: "Lingerie", category: "Underwear", thumbnailColor: "#2D1A3A", promptFragment: "sheer lace lingerie set, bra and thong, cleavage" },
  { id: "outfit-15", name: "Stockings", category: "Underwear", thumbnailColor: "#1A2D3A", promptFragment: "thigh-high stockings with garter belt, otherwise nude, exposed" },
  { id: "outfit-16", name: "G-String", category: "Underwear", thumbnailColor: "#3A1A2D", promptFragment: "wearing only thin g-string, nearly naked, breasts exposed" },
  { id: "outfit-17", name: "Fishnet Stockings", category: "Underwear", thumbnailColor: "#2D3A1A", promptFragment: "fishnet stockings, diamond mesh pattern, seductive revealing legwear" },
  { id: "outfit-18", name: "Torn Pantyhose", category: "Underwear", thumbnailColor: "#3A2D1A", promptFragment: "ripped torn pantyhose, holes exposing bare skin, shredded" },
  { id: "outfit-19", name: "Body Stocking", category: "Underwear", thumbnailColor: "#1A3A2D", promptFragment: "full body stocking mesh one-piece, sheer, everything visible" },
  { id: "outfit-20", name: "Rope", category: "Underwear", thumbnailColor: "#2D1A2D", promptFragment: "decorative shibari rope bondage harness, intricate knotwork art" },
  { id: "outfit-21", name: "Easy Access", category: "Underwear", thumbnailColor: "#1A2D2D", promptFragment: "clothing with easy access openings, strategic zippers and snaps" },
  { id: "outfit-22", name: "Harness", category: "Underwear", thumbnailColor: "#3A3A1A", promptFragment: "leather body harness, straps crossing chest, metal buckles" },
  { id: "outfit-23", name: "Strap-on", category: "Underwear", thumbnailColor: "#2D3A3A", promptFragment: "strap-on harness with attached dildo, leather straps, dominant" },
  { id: "outfit-24", name: "Thigh Highs", category: "Underwear", thumbnailColor: "#3A1A3A", promptFragment: "thigh-high socks reaching upper thigh, bare skin gap" },
  { id: "outfit-25", name: "Pantyhose", category: "Underwear", thumbnailColor: "#1A3A3A", promptFragment: "sheer pantyhose covering legs and hips, smooth nylon" },
  { id: "outfit-26", name: "Lace Bodysuit", category: "Underwear", thumbnailColor: "#2D2D1A", promptFragment: "one-piece lace bodysuit, floral pattern, sheer see-through elegant" },
  { id: "outfit-27", name: "Slingshot Bikini", category: "Underwear", thumbnailColor: "#3A2D3A", promptFragment: "extreme slingshot bikini, minimal fabric, single string connecting" },

  // Everyday
  { id: "outfit-28", name: "Casual", category: "Everyday", thumbnailColor: "#2B1C3C", promptFragment: "casual everyday clothes, fitted t-shirt and jeans, relaxed" },
  { id: "outfit-29", name: "Sundress", category: "Everyday", thumbnailColor: "#1C2B3C", promptFragment: "light flowy summer sundress, floral pattern, thin straps" },
  { id: "outfit-30", name: "Sneakers", category: "Everyday", thumbnailColor: "#3C1C2B", promptFragment: "sporty sneakers, athletic casual footwear, laced up clean" },
  { id: "outfit-31", name: "High Heels", category: "Everyday", thumbnailColor: "#2B3C1C", promptFragment: "tall stiletto high heels, elongated legs, strappy design" },
  { id: "outfit-32", name: "Hoodie", category: "Everyday", thumbnailColor: "#3C2B1C", promptFragment: "oversized hoodie sweatshirt, cozy and baggy, comfortable loungewear" },
  { id: "outfit-33", name: "Crop Top", category: "Everyday", thumbnailColor: "#1C3C2B", promptFragment: "tight crop top exposing midriff, short-cut showing toned belly" },
  { id: "outfit-34", name: "Fishnet Croptop", category: "Everyday", thumbnailColor: "#2B1C2B", promptFragment: "fishnet mesh crop top, see-through netting, skin visible" },
  { id: "outfit-35", name: "Wet Shirt", category: "Everyday", thumbnailColor: "#1C2B2B", promptFragment: "white shirt soaked wet, fabric clinging transparently, nipples showing" },
  { id: "outfit-36", name: "Virgin Killer Sweater", category: "Everyday", thumbnailColor: "#3C3C1C", promptFragment: "virgin killer sweater, extreme backless design, front coverage only" },
  { id: "outfit-37", name: "Tube Top", category: "Everyday", thumbnailColor: "#2B3C3C", promptFragment: "strapless tube top, bare shoulders, minimal upper body coverage" },
  { id: "outfit-38", name: "Keyhole Sweater", category: "Everyday", thumbnailColor: "#3C1C3C", promptFragment: "keyhole sweater, cutout window revealing cleavage, cozy turtleneck" },
  { id: "outfit-39", name: "Thigh High Socks", category: "Everyday", thumbnailColor: "#1C3C3C", promptFragment: "thigh-high striped socks, colorful cotton legwear, cute playful" },
  { id: "outfit-40", name: "Miniskirt", category: "Everyday", thumbnailColor: "#2B2B1C", promptFragment: "very short miniskirt, barely covering, tight fitting, provocative" },
  { id: "outfit-41", name: "Micro Skirt", category: "Everyday", thumbnailColor: "#3C2B3C", promptFragment: "extremely short micro skirt, barely covers anything, revealing" },
  { id: "outfit-42", name: "Overalls", category: "Everyday", thumbnailColor: "#2B3C2B", promptFragment: "denim overalls, one strap undone, casual farmer-chic playful" },
  { id: "outfit-43", name: "Jeans", category: "Everyday", thumbnailColor: "#1C1C3C", promptFragment: "tight fitted blue jeans, denim hugging curves, classic style" },
  { id: "outfit-44", name: "Short-Shorts", category: "Everyday", thumbnailColor: "#3C1C1C", promptFragment: "very short denim cutoffs, frayed edges, pockets peeking out" },
  { id: "outfit-45", name: "Blouse", category: "Everyday", thumbnailColor: "#1C3C1C", promptFragment: "semi-sheer button-up blouse, silk fabric, buttons undone revealing" },
  { id: "outfit-46", name: "Torn", category: "Everyday", thumbnailColor: "#2B2B3C", promptFragment: "deliberately torn ripped clothing, distressed fabric, grunge punk" },
  { id: "outfit-47", name: "Turtleneck", category: "Everyday", thumbnailColor: "#3C2B2B", promptFragment: "tight turtleneck sweater, high collar, form-fitting knit, curvy" },
  { id: "outfit-48", name: "Trenchcoat", category: "Everyday", thumbnailColor: "#2B3C2B", promptFragment: "long trenchcoat belted, nothing underneath, flasher aesthetic, open" },
  { id: "outfit-49", name: "Nano Skirt", category: "Everyday", thumbnailColor: "#1A2B3C", promptFragment: "impossibly tiny nano skirt, essentially just a wide belt" },
  { id: "outfit-50", name: "Raincoat", category: "Everyday", thumbnailColor: "#3C1A2B", promptFragment: "transparent raincoat over bare skin, clear PVC, raindrops" },
  { id: "outfit-51", name: "Daisy Duke", category: "Everyday", thumbnailColor: "#2B3C1A", promptFragment: "daisy duke cutoff shorts, plaid shirt tied at waist" },
  { id: "outfit-52", name: "Plaid Skirt", category: "Everyday", thumbnailColor: "#3C2B1A", promptFragment: "plaid tartan pleated skirt, schoolgirl pattern, short hemline" },
  { id: "outfit-53", name: "Cheongsam", category: "Everyday", thumbnailColor: "#1A3C2B", promptFragment: "traditional cheongsam qipao, high collar, side slits, embroidered" },

  // Formal
  { id: "outfit-54", name: "Formal", category: "Formal", thumbnailColor: "#2C1D3B", promptFragment: "formal evening attire, sophisticated elegant gown, high-class refined" },
  { id: "outfit-55", name: "Sheer Dress", category: "Formal", thumbnailColor: "#1D2C3B", promptFragment: "completely sheer see-through dress, body visible beneath, daring" },
  { id: "outfit-56", name: "Mini Dress", category: "Formal", thumbnailColor: "#3B1D2C", promptFragment: "tight short mini cocktail dress, form-fitting, club-ready revealing" },
  { id: "outfit-57", name: "Elegant", category: "Formal", thumbnailColor: "#2C3B1D", promptFragment: "elegant sophisticated long gown, flowing fabric, red carpet" },
  { id: "outfit-58", name: "Double Slit", category: "Formal", thumbnailColor: "#3B2C1D", promptFragment: "dress with double high slits, both legs fully exposed" },
  { id: "outfit-59", name: "Pencil Dress", category: "Formal", thumbnailColor: "#1D3B2C", promptFragment: "tight pencil dress hugging every curve, knee-length professional" },
  { id: "outfit-60", name: "Bodycon Dress", category: "Formal", thumbnailColor: "#2C1D2C", promptFragment: "bodycon dress clinging to every curve, ultra tight fabric" },
  { id: "outfit-61", name: "Wedding Dress", category: "Formal", thumbnailColor: "#1D2C2C", promptFragment: "white bridal wedding dress, veil, lace bodice, flowing" },
  { id: "outfit-62", name: "Suit", category: "Formal", thumbnailColor: "#3B3B1D", promptFragment: "tailored women's suit, fitted blazer and pants, power" },
  { id: "outfit-63", name: "Metallic Dress", category: "Formal", thumbnailColor: "#2C3B3B", promptFragment: "shimmering metallic dress reflecting light, gold or silver" },
  { id: "outfit-64", name: "Plunging Halter", category: "Formal", thumbnailColor: "#3B1D3B", promptFragment: "halter dress, deep plunging neckline to navel, cleavage" },
  { id: "outfit-65", name: "Sequins", category: "Formal", thumbnailColor: "#1D3B3B", promptFragment: "sequin-covered sparkling dress, glittering with every movement, dazzling" },
  { id: "outfit-66", name: "Net Dress", category: "Formal", thumbnailColor: "#2C2C1D", promptFragment: "fishnet mesh dress over bare skin, wide diamond net" },
  { id: "outfit-67", name: "Fur Coat", category: "Formal", thumbnailColor: "#3B2C3B", promptFragment: "luxurious fur coat draped open, nothing underneath, extravagant" },
  { id: "outfit-68", name: "Victorian Gown", category: "Formal", thumbnailColor: "#2C3B2C", promptFragment: "elaborate Victorian gown, tight corset, bustle, puffy sleeves" },
  { id: "outfit-69", name: "Hijab", category: "Formal", thumbnailColor: "#1D1D3B", promptFragment: "traditional hijab head covering, modest garment draped around head" },

  // Uniforms
  { id: "outfit-70", name: "College Uniform", category: "Uniforms", thumbnailColor: "#2E1E3E", promptFragment: "college uniform, plaid skirt, white blouse, knee socks" },
  { id: "outfit-71", name: "Teacher", category: "Uniforms", thumbnailColor: "#1E2E3E", promptFragment: "teacher outfit, glasses, pencil skirt, blouse, authoritative academic" },
  { id: "outfit-72", name: "Nurse", category: "Uniforms", thumbnailColor: "#3E1E2E", promptFragment: "sexy nurse uniform, short white dress, red cross" },
  { id: "outfit-73", name: "Maid", category: "Uniforms", thumbnailColor: "#2E3E1E", promptFragment: "French maid outfit, black and white, frilly apron headband" },
  { id: "outfit-74", name: "Flight Attendant", category: "Uniforms", thumbnailColor: "#3E2E1E", promptFragment: "flight attendant uniform, pillbox hat, fitted blazer, polished" },
  { id: "outfit-75", name: "Military", category: "Uniforms", thumbnailColor: "#1E3E2E", promptFragment: "military dress uniform, medals, peaked cap, commanding officer" },
  { id: "outfit-76", name: "Army Combat", category: "Uniforms", thumbnailColor: "#2E1E2E", promptFragment: "army combat camouflage fatigues, tactical vest, dog tags" },
  { id: "outfit-77", name: "Police", category: "Uniforms", thumbnailColor: "#1E2E2E", promptFragment: "police officer uniform, badge, utility belt, handcuffs visible" },
  { id: "outfit-78", name: "Firefighter", category: "Uniforms", thumbnailColor: "#3E3E1E", promptFragment: "firefighter turnout gear, suspenders over bare chest, helmet" },
  { id: "outfit-79", name: "Prison Jumpsuit", category: "Uniforms", thumbnailColor: "#2E3E3E", promptFragment: "orange prison jumpsuit, partially unzipped, inmate number visible" },
  { id: "outfit-80", name: "Secretary", category: "Uniforms", thumbnailColor: "#3E1E3E", promptFragment: "sexy secretary, tight pencil skirt, glasses, buttons straining" },
  { id: "outfit-81", name: "Chef", category: "Uniforms", thumbnailColor: "#1E3E3E", promptFragment: "chef uniform, white double-breasted jacket, tall toque hat" },
  { id: "outfit-82", name: "Racer", category: "Uniforms", thumbnailColor: "#2E2E1E", promptFragment: "motorsport racing suit, sponsor patches, tight fireproof jumpsuit" },
  { id: "outfit-83", name: "Astronaut", category: "Uniforms", thumbnailColor: "#3E2E3E", promptFragment: "astronaut suit partially unzipped, NASA patches, helmet nearby" },
  { id: "outfit-84", name: "Nun", category: "Uniforms", thumbnailColor: "#2E3E2E", promptFragment: "traditional nun habit, wimple and veil, cross necklace" },
  { id: "outfit-85", name: "Nerd", category: "Uniforms", thumbnailColor: "#1E1E3E", promptFragment: "nerdy outfit, thick-rimmed glasses, suspenders, button-up shirt tucked" },
  { id: "outfit-86", name: "Martial Arts", category: "Uniforms", thumbnailColor: "#3E1E1E", promptFragment: "martial arts gi, white robe, colored belt tied, barefoot" },
  { id: "outfit-87", name: "Latex Nurse", category: "Uniforms", thumbnailColor: "#1E3E1E", promptFragment: "shiny latex rubber nurse outfit, tight glossy, red cross" },

  // Activewear
  { id: "outfit-88", name: "Bikini", category: "Activewear", thumbnailColor: "#2A1A3A", promptFragment: "small string bikini, cleavage showing, toned stomach visible" },
  { id: "outfit-89", name: "Micro Bikini", category: "Activewear", thumbnailColor: "#1A2A3A", promptFragment: "extremely tiny micro bikini, minimal fabric, barely covering" },
  { id: "outfit-90", name: "Swimwear", category: "Activewear", thumbnailColor: "#3A1A2A", promptFragment: "sleek one-piece swimsuit, high-cut legs, sporty glamorous fit" },
  { id: "outfit-91", name: "Competition Swimsuit", category: "Activewear", thumbnailColor: "#2A3A1A", promptFragment: "tight competition one-piece swimsuit, athletic racing cut streamlined" },
  { id: "outfit-92", name: "Yoga", category: "Activewear", thumbnailColor: "#3A2A1A", promptFragment: "tight yoga pants and sports bra, form-fitting activewear" },
  { id: "outfit-93", name: "Athletic", category: "Activewear", thumbnailColor: "#1A3A2A", promptFragment: "athletic sportswear, moisture-wicking fabric, sporty energetic fitness look" },
  { id: "outfit-94", name: "Cheerleader", category: "Activewear", thumbnailColor: "#2A1A2A", promptFragment: "cheerleader outfit, pleated skirt, crop top, pom-poms, peppy" },
  { id: "outfit-95", name: "Cheerleader Uniform", category: "Activewear", thumbnailColor: "#1A2A2A", promptFragment: "full cheerleader uniform, school colors, matching skirt, spirited" },
  { id: "outfit-96", name: "Gym", category: "Activewear", thumbnailColor: "#3A3A1A", promptFragment: "gym workout clothes, tight shorts, tank top, sweaty skin" },
  { id: "outfit-97", name: "Leotard", category: "Activewear", thumbnailColor: "#2A3A3A", promptFragment: "high-cut gymnastics leotard, stretchy one-piece, athletic revealing" },
  { id: "outfit-98", name: "Dancer", category: "Activewear", thumbnailColor: "#3A1A3A", promptFragment: "dance outfit, ballet slippers, tutu skirt, graceful performance" },
  { id: "outfit-99", name: "Singlet", category: "Activewear", thumbnailColor: "#1A3A3A", promptFragment: "tight wrestling singlet one-piece, form-fitting spandex bodysuit" },
  { id: "outfit-100", name: "Tennis", category: "Activewear", thumbnailColor: "#2A2A1A", promptFragment: "short white tennis skirt, fitted polo top, pleated sporty" },
  { id: "outfit-101", name: "Belly Dancer", category: "Activewear", thumbnailColor: "#3A2A3A", promptFragment: "ornate belly dancer outfit, coin belt, jeweled bralette" },
  { id: "outfit-102", name: "Ninja Bodysuit", category: "Activewear", thumbnailColor: "#2A3A2A", promptFragment: "tight black ninja bodysuit, sleek stealthy, partially masked" },
  { id: "outfit-103", name: "Stripper Outfit", category: "Activewear", thumbnailColor: "#1A1A3A", promptFragment: "flashy stripper stage outfit, sequins rhinestones, platform heels" },

  // Costumes
  { id: "outfit-104", name: "Dominatrix", category: "Costumes", thumbnailColor: "#2C1C3C", promptFragment: "dominatrix outfit, leather corset, thigh-high boots, holding whip" },
  { id: "outfit-105", name: "Princess", category: "Costumes", thumbnailColor: "#1C2C3C", promptFragment: "fairy tale princess gown, tiara, puffy sleeves, royal" },
  { id: "outfit-106", name: "Kimono", category: "Costumes", thumbnailColor: "#3C1C2C", promptFragment: "traditional Japanese kimono, silk floral pattern, obi belt" },
  { id: "outfit-107", name: "Winter", category: "Costumes", thumbnailColor: "#2C3C1C", promptFragment: "cozy winter clothes, fur-trimmed coat, knit sweater, warm" },
  { id: "outfit-108", name: "Greek Goddess", category: "Costumes", thumbnailColor: "#3C2C1C", promptFragment: "flowing white Greek goddess toga, gold leaf crown" },
  { id: "outfit-109", name: "Priestess", category: "Costumes", thumbnailColor: "#1C3C2C", promptFragment: "mystical priestess robes, occult symbols, hooded dark cloak" },
  { id: "outfit-110", name: "Cosplay", category: "Costumes", thumbnailColor: "#2C1C2C", promptFragment: "elaborate anime cosplay costume, colorful wig, character accurate" },
  { id: "outfit-111", name: "Full Armour", category: "Costumes", thumbnailColor: "#1C2C2C", promptFragment: "medieval knight plate armor, polished steel, visor raised up" },
  { id: "outfit-112", name: "Fantasy Armour", category: "Costumes", thumbnailColor: "#3C3C1C", promptFragment: "fantasy armor, exposed midriff, decorative plate and chainmail" },
  { id: "outfit-113", name: "Sailor Dress", category: "Costumes", thumbnailColor: "#2C3C3C", promptFragment: "sailor moon style dress, navy collar, bow, pleated skirt" },
  { id: "outfit-114", name: "Tutu", category: "Costumes", thumbnailColor: "#3C1C3C", promptFragment: "fluffy pink tutu, ballerina costume, tied pointe shoes" },
  { id: "outfit-115", name: "Bunny Onesie", category: "Costumes", thumbnailColor: "#1C3C3C", promptFragment: "plush bunny onesie pajamas, floppy ears, fluffy pom tail" },
  { id: "outfit-116", name: "Sci-Fi", category: "Costumes", thumbnailColor: "#2C2C1C", promptFragment: "futuristic sci-fi costume, glowing neon accents, sleek bodysuit" },
  { id: "outfit-117", name: "Cowgirl", category: "Costumes", thumbnailColor: "#3C2C3C", promptFragment: "cowgirl outfit, cowboy hat, denim shorts, plaid tied" },
  { id: "outfit-118", name: "Burlesque", category: "Costumes", thumbnailColor: "#2C3C2C", promptFragment: "burlesque costume, feathered headpiece, corset, long gloves, tassels" },
  { id: "outfit-119", name: "Cape", category: "Costumes", thumbnailColor: "#1C1C3C", promptFragment: "dramatic flowing cape, nothing underneath, billowing in wind" },
  { id: "outfit-120", name: "Steampunk", category: "Costumes", thumbnailColor: "#3C1C1C", promptFragment: "steampunk outfit, goggles, corset, gears, Victorian industrial aesthetic" },
  { id: "outfit-121", name: "Clown", category: "Costumes", thumbnailColor: "#1C3C1C", promptFragment: "sexy clown costume, ruffled collar, painted face, colorful" },
  { id: "outfit-122", name: "Samurai", category: "Costumes", thumbnailColor: "#2C2C3C", promptFragment: "samurai armor, ornate chest plate, kabuto helmet, katana" },
  { id: "outfit-123", name: "Tribal", category: "Costumes", thumbnailColor: "#3C2C2C", promptFragment: "tribal warrior outfit, body markings, bone jewelry, primal" },
  { id: "outfit-124", name: "Viking", category: "Costumes", thumbnailColor: "#2C3C2C", promptFragment: "Viking costume, fur cape, leather bracers, horned helmet" },
  { id: "outfit-125", name: "Space Armour", category: "Costumes", thumbnailColor: "#1A2C3C", promptFragment: "futuristic space combat armor, powered exoskeleton, glowing visor" },
  { id: "outfit-126", name: "Hippie", category: "Costumes", thumbnailColor: "#3C1A2C", promptFragment: "retro hippie outfit, tie-dye shirt, bell bottoms, flower crown" },
  { id: "outfit-127", name: "Easter Bunny", category: "Costumes", thumbnailColor: "#2C3C1A", promptFragment: "playful Easter bunny costume, fluffy ears, pastel colors" },
  { id: "outfit-128", name: "Silk Saree", category: "Costumes", thumbnailColor: "#3C2C1A", promptFragment: "traditional Indian silk saree, ornate gold border, jewelry" },
  { id: "outfit-129", name: "Sheer Nightgown", category: "Costumes", thumbnailColor: "#1A3C2C", promptFragment: "long sheer see-through nightgown, transparent flowing, body visible" },

  // Sleepwear / Loungewear
  { id: "outfit-130", name: "Nightdress", category: "Everyday", thumbnailColor: "#2D1B3D", promptFragment: "short silky nightdress, thin spaghetti straps, soft satin" },
  { id: "outfit-131", name: "Silk Robe", category: "Everyday", thumbnailColor: "#1B2D3D", promptFragment: "open silk robe loosely draped, nothing underneath, morning" },
  { id: "outfit-132", name: "Bathrobe", category: "Everyday", thumbnailColor: "#3D1B2D", promptFragment: "fluffy white bathrobe loosely tied, fresh from shower" },
  { id: "outfit-133", name: "Satin PJs", category: "Everyday", thumbnailColor: "#2D3D1B", promptFragment: "matching satin pajama set, button-up top, silky sleepwear" },

  // Bodysuit
  { id: "outfit-134", name: "Bodysuit", category: "Underwear", thumbnailColor: "#3D2D1B", promptFragment: "tight one-piece bodysuit, form-fitting, snap closure, sleek" },

  // Halloween
  { id: "outfit-135", name: "Angel", category: "Halloween", thumbnailColor: "#2F1F3F", promptFragment: "angel costume, white feathered wings, halo, flowing dress" },
  { id: "outfit-136", name: "Devil", category: "Halloween", thumbnailColor: "#1F2F3F", promptFragment: "devil costume, red horns, pointed tail, pitchfork, seductive" },
  { id: "outfit-137", name: "Cat", category: "Halloween", thumbnailColor: "#3F1F2F", promptFragment: "cat costume, cat ears headband, drawn whiskers, tail" },
  { id: "outfit-138", name: "Fairy", category: "Halloween", thumbnailColor: "#2F3F1F", promptFragment: "fairy costume, translucent glitter wings, flower crown, sparkly" },
  { id: "outfit-139", name: "Alien", category: "Halloween", thumbnailColor: "#3F2F1F", promptFragment: "alien costume, green skin, antennae, metallic bodysuit, extraterrestrial" },
  { id: "outfit-140", name: "Superhero", category: "Halloween", thumbnailColor: "#1F3F2F", promptFragment: "superhero costume, cape, mask, tight bodysuit, chest emblem" },
  { id: "outfit-141", name: "Supervillain", category: "Halloween", thumbnailColor: "#2F1F2F", promptFragment: "supervillain costume, dark cape, menacing mask, sinister powerful" },
  { id: "outfit-142", name: "Goth", category: "Halloween", thumbnailColor: "#1F2F2F", promptFragment: "goth outfit, black lipstick, fishnet, choker, platform boots" },
  { id: "outfit-143", name: "Punk", category: "Halloween", thumbnailColor: "#3F3F1F", promptFragment: "punk outfit, spiked collar, ripped tee, combat boots" },
  { id: "outfit-144", name: "Latex", category: "Halloween", thumbnailColor: "#2F3F3F", promptFragment: "full body shiny latex catsuit, skin-tight glossy black" },
  { id: "outfit-145", name: "Corset", category: "Halloween", thumbnailColor: "#3F1F3F", promptFragment: "tight-laced corset cinching waist, pushed up bust, boned" },
  { id: "outfit-146", name: "Bodycon Dress", category: "Formal", thumbnailColor: "#1F3F3F", promptFragment: "figure-hugging bodycon dress, clinging every curve, nothing hidden" },
];

// ---------------------------------------------------------------------------
// Utility
// ---------------------------------------------------------------------------
export function getPresetCategories(presets: Preset[]): string[] {
  const unique = Array.from(new Set(presets.map((p) => p.category)));
  return ["All", ...unique];
}
