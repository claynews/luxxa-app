export interface Preset {
  id: string;
  name: string;
  category: string;
  thumbnailColor: string;
  promptFragment: string;
}

export const posePresets: Preset[] = [
  { id: "pose-1", name: "Standing", category: "Solo", thumbnailColor: "#3B2D4A", promptFragment: "standing upright, full body visible" },
  { id: "pose-2", name: "Sitting", category: "Solo", thumbnailColor: "#2D3B4A", promptFragment: "sitting down, relaxed pose" },
  { id: "pose-3", name: "Lying Down", category: "Solo", thumbnailColor: "#4A2D3B", promptFragment: "lying down on a surface, looking at camera" },
  { id: "pose-4", name: "Selfie", category: "Solo", thumbnailColor: "#3B4A2D", promptFragment: "taking a selfie, close-up, arm extended" },
  { id: "pose-5", name: "Portrait", category: "Solo", thumbnailColor: "#4A3B2D", promptFragment: "portrait shot, shoulders up, looking at camera" },
  { id: "pose-6", name: "Kneeling", category: "Solo", thumbnailColor: "#2D4A3B", promptFragment: "kneeling on the ground" },
  { id: "pose-7", name: "Leaning", category: "Suggestive", thumbnailColor: "#4A2D4A", promptFragment: "leaning against a wall, looking over shoulder" },
  { id: "pose-8", name: "Back View", category: "Body Focus", thumbnailColor: "#2D4A4A", promptFragment: "seen from behind, looking over shoulder" },
  { id: "pose-9", name: "Close Up", category: "Body Focus", thumbnailColor: "#3B3B4A", promptFragment: "extreme close-up, face filling frame" },
  { id: "pose-10", name: "Dancing", category: "Solo", thumbnailColor: "#4A3B3B", promptFragment: "mid-dance movement, dynamic pose" },
  { id: "pose-11", name: "Stretching", category: "Body Focus", thumbnailColor: "#3B4A3B", promptFragment: "stretching, arms above head" },
  { id: "pose-12", name: "Walking", category: "Solo", thumbnailColor: "#4A4A2D", promptFragment: "walking toward camera, confident stride" },
];

export const backgroundPresets: Preset[] = [
  { id: "bg-1", name: "Bedroom", category: "Indoor", thumbnailColor: "#2D2040", promptFragment: "in a luxurious bedroom, soft ambient lighting" },
  { id: "bg-2", name: "Living Room", category: "Indoor", thumbnailColor: "#302535", promptFragment: "in a modern living room, warm lighting" },
  { id: "bg-3", name: "Hotel", category: "Indoor", thumbnailColor: "#352530", promptFragment: "in an elegant hotel room, city view through window" },
  { id: "bg-4", name: "Beach", category: "Outdoor", thumbnailColor: "#1A3040", promptFragment: "on a beautiful tropical beach, clear blue water, sunny day" },
  { id: "bg-5", name: "Pool", category: "Outdoor", thumbnailColor: "#1A3545", promptFragment: "poolside at a luxury resort, sparkling water" },
  { id: "bg-6", name: "Office", category: "Indoor", thumbnailColor: "#252535", promptFragment: "in a modern glass office, city skyline behind" },
  { id: "bg-7", name: "Studio", category: "Indoor", thumbnailColor: "#1A1A2A", promptFragment: "professional photo studio, soft white backdrop" },
  { id: "bg-8", name: "City Night", category: "Outdoor", thumbnailColor: "#151525", promptFragment: "city street at night, neon lights, rain-wet pavement" },
  { id: "bg-9", name: "Nature", category: "Outdoor", thumbnailColor: "#1A3020", promptFragment: "in a lush forest clearing, dappled sunlight" },
  { id: "bg-10", name: "Rooftop", category: "Outdoor", thumbnailColor: "#252030", promptFragment: "on a rooftop terrace, golden hour sunset" },
  { id: "bg-11", name: "Bathroom", category: "Indoor", thumbnailColor: "#202530", promptFragment: "in a luxury marble bathroom, steam, soft lighting" },
  { id: "bg-12", name: "Gym", category: "Indoor", thumbnailColor: "#252025", promptFragment: "in a modern gym, mirrors and equipment visible" },
];

export const outfitPresets: Preset[] = [
  { id: "outfit-1", name: "Casual", category: "Everyday", thumbnailColor: "#353030", promptFragment: "wearing casual everyday clothes, t-shirt and jeans" },
  { id: "outfit-2", name: "Formal", category: "Formal", thumbnailColor: "#252535", promptFragment: "wearing elegant formal attire, well-tailored" },
  { id: "outfit-3", name: "Swimwear", category: "Minimal", thumbnailColor: "#1A3040", promptFragment: "wearing a stylish swimsuit" },
  { id: "outfit-4", name: "Lingerie", category: "Underwear", thumbnailColor: "#3B2030", promptFragment: "wearing delicate lace lingerie" },
  { id: "outfit-5", name: "Sporty", category: "Everyday", thumbnailColor: "#203530", promptFragment: "wearing athletic sportswear, fitted" },
  { id: "outfit-6", name: "Naked", category: "Minimal", thumbnailColor: "#2A2025", promptFragment: "nude, tasteful artistic pose" },
  { id: "outfit-7", name: "Oiled Up", category: "Minimal", thumbnailColor: "#352520", promptFragment: "body glistening with oil, minimal clothing" },
  { id: "outfit-8", name: "Stockings", category: "Underwear", thumbnailColor: "#302030", promptFragment: "wearing sheer stockings and garter belt" },
  { id: "outfit-9", name: "Dress", category: "Formal", thumbnailColor: "#302535", promptFragment: "wearing a beautiful form-fitting dress" },
  { id: "outfit-10", name: "School Uniform", category: "Costumes", thumbnailColor: "#253035", promptFragment: "wearing a school uniform, plaid skirt" },
  { id: "outfit-11", name: "Nurse", category: "Costumes", thumbnailColor: "#303035", promptFragment: "wearing a nurse costume" },
  { id: "outfit-12", name: "Maid", category: "Costumes", thumbnailColor: "#202530", promptFragment: "wearing a French maid outfit" },
];

export const actionPresets: Preset[] = [
  { id: "act-1", name: "Walk", category: "Movement", thumbnailColor: "#303040", promptFragment: "walking toward camera" },
  { id: "act-2", name: "Dance", category: "Movement", thumbnailColor: "#403030", promptFragment: "dancing sensually" },
  { id: "act-3", name: "Turn Around", category: "Movement", thumbnailColor: "#304030", promptFragment: "slowly turning around" },
  { id: "act-4", name: "Wave", category: "Flirty", thumbnailColor: "#403040", promptFragment: "waving at camera" },
  { id: "act-5", name: "Hair Flip", category: "Flirty", thumbnailColor: "#304040", promptFragment: "flipping hair dramatically" },
  { id: "act-6", name: "Smile", category: "Expression", thumbnailColor: "#404030", promptFragment: "smiling warmly at camera" },
  { id: "act-7", name: "Wink", category: "Flirty", thumbnailColor: "#354035", promptFragment: "winking playfully" },
  { id: "act-8", name: "Blow Kiss", category: "Flirty", thumbnailColor: "#403545", promptFragment: "blowing a kiss at camera" },
];

export function getPresetCategories(presets: Preset[]): string[] {
  const cats = new Set(presets.map((p) => p.category));
  return ["All", ...Array.from(cats)];
}
