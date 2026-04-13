export interface Outfit {
  id: string;
  name: string;
  category: string;
  promptFragment: string;
}

export const outfits: Outfit[] = [
  // None
  { id: "nude", name: "Nude", category: "None", promptFragment: "completely nude, naked, bare skin, no clothing" },
  { id: "topless", name: "Topless", category: "None", promptFragment: "topless, bare breasts, wearing only panties" },

  // Lingerie
  { id: "lingerie", name: "Lingerie", category: "Lingerie", promptFragment: "wearing sexy lace lingerie, bra and panties, sheer fabric" },
  { id: "corset", name: "Corset", category: "Lingerie", promptFragment: "wearing tight black corset, lace details, stockings" },
  { id: "bodysuit", name: "Bodysuit", category: "Lingerie", promptFragment: "wearing sheer mesh bodysuit, see-through" },
  { id: "stockings-only", name: "Stockings Only", category: "Lingerie", promptFragment: "wearing only thigh-high stockings, nothing else" },
  { id: "babydoll", name: "Babydoll", category: "Lingerie", promptFragment: "wearing sheer babydoll nightie, see-through" },

  // Casual
  { id: "bikini", name: "Bikini", category: "Casual", promptFragment: "wearing tiny string bikini, minimal coverage" },
  { id: "crop-top", name: "Crop Top", category: "Casual", promptFragment: "wearing crop top showing midriff, short shorts" },
  { id: "sundress", name: "Sundress", category: "Casual", promptFragment: "wearing short flowy sundress, low neckline" },
  { id: "yoga-pants", name: "Yoga Pants", category: "Casual", promptFragment: "wearing tight yoga pants, sports bra, athletic" },
  { id: "tank-top", name: "Tank Top", category: "Casual", promptFragment: "wearing thin white tank top, no bra, short shorts" },

  // Cosplay
  { id: "schoolgirl", name: "Schoolgirl", category: "Cosplay", promptFragment: "wearing schoolgirl outfit, plaid skirt, white shirt, tie" },
  { id: "maid", name: "Maid", category: "Cosplay", promptFragment: "wearing french maid outfit, short skirt, apron" },
  { id: "nurse", name: "Nurse", category: "Cosplay", promptFragment: "wearing sexy nurse outfit, short white dress" },
  { id: "bunny", name: "Bunny Girl", category: "Cosplay", promptFragment: "wearing bunny girl outfit, bunny ears, fishnets" },
  { id: "cheerleader", name: "Cheerleader", category: "Cosplay", promptFragment: "wearing cheerleader outfit, short skirt, pom poms" },
];

export function getOutfit(id: string): Outfit | undefined {
  return outfits.find((o) => o.id === id);
}

export const outfitCategories = ["None", "Lingerie", "Casual", "Cosplay"];
