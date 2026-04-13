export interface VideoAction {
  id: string;
  name: string;
  category: string;
  promptFragment: string;
}

export const videoActions: VideoAction[] = [
  { id: "dancing", name: "Dancing", category: "Dance", promptFragment: "dancing sensually, moving hips, rhythmic body movement" },
  { id: "hair-flip", name: "Hair Flip", category: "Flirty", promptFragment: "flipping hair back, running fingers through hair, confident" },
  { id: "walking", name: "Walking", category: "Movement", promptFragment: "walking towards camera, confident stride, maintaining eye contact" },
  { id: "blowing-kiss", name: "Blowing Kiss", category: "Flirty", promptFragment: "blowing a kiss at camera, flirty wink, playful expression" },
  { id: "stretching", name: "Stretching", category: "Movement", promptFragment: "stretching arms above head, arching back, athletic movement" },
  { id: "selfie", name: "Selfie", category: "Solo", promptFragment: "holding phone taking selfie, posing, duck lips peace sign" },
  { id: "laughing", name: "Laughing", category: "Expression", promptFragment: "laughing genuinely, head tilted back, joyful candid moment" },
  { id: "looking-back", name: "Looking Back", category: "Suggestive", promptFragment: "looking over shoulder at camera, mysterious seductive glance" },
  { id: "sitting-down", name: "Sitting Down", category: "Movement", promptFragment: "sitting down gracefully, crossing legs, adjusting position slowly" },
  { id: "standing-up", name: "Standing Up", category: "Movement", promptFragment: "standing up from seated, confident posture, smooth movement" },
  { id: "lying-down", name: "Lying Down", category: "Suggestive", promptFragment: "lying down on bed, getting comfortable, stretching out" },
  { id: "turning", name: "Turning Around", category: "Tease", promptFragment: "slowly turning around full rotation, showing all angles" },
  { id: "waving", name: "Waving", category: "Expression", promptFragment: "waving at camera, friendly greeting, warm smile" },
  { id: "body-roll", name: "Body Roll", category: "Dance", promptFragment: "slow body roll, sensual movement, hip motion" },
  { id: "leaning-in", name: "Leaning In", category: "Romance", promptFragment: "leaning towards camera, getting close, intimate eye contact" },
];

export function getVideoAction(id: string): VideoAction | undefined {
  return videoActions.find((a) => a.id === id);
}

export const videoActionCategories = ["Solo", "Flirty", "Dance", "Tease", "Suggestive", "Romance", "Movement", "Expression"];
