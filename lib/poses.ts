export interface Pose {
  id: string;
  name: string;
  category: "solo" | "intimate" | "oral" | "sex" | "group" | "bondage" | "cum";
  description: string;
  skeletonFile: string;
  requiresPartner: boolean;
  isNSFW: boolean;
}

export const poses: Pose[] = [
  {
    id: "standing",
    name: "Standing",
    category: "solo",
    description: "standing, full body, facing camera, confident pose",
    skeletonFile: "standing.png",
    requiresPartner: false,
    isNSFW: false,
  },
  {
    id: "selfie",
    name: "Selfie",
    category: "solo",
    description: "taking selfie, close up face and chest, hand holding phone, smiling",
    skeletonFile: "selfie.png",
    requiresPartner: false,
    isNSFW: false,
  },
  {
    id: "lying",
    name: "Lying Down",
    category: "solo",
    description: "lying on back on bed, relaxed pose, looking at camera",
    skeletonFile: "lying.png",
    requiresPartner: false,
    isNSFW: false,
  },
  {
    id: "kneeling",
    name: "Kneeling",
    category: "solo",
    description: "kneeling on floor, upright torso, hands on thighs, looking up",
    skeletonFile: "kneeling.png",
    requiresPartner: false,
    isNSFW: false,
  },
  {
    id: "all-fours",
    name: "All Fours",
    category: "intimate",
    description: "on all fours, hands and knees, arched back, looking at camera",
    skeletonFile: "allfours.png",
    requiresPartner: false,
    isNSFW: true,
  },
  {
    id: "bent-over",
    name: "Bent Over",
    category: "intimate",
    description: "bent over, hands on surface, rear view, arched back",
    skeletonFile: "bentover.png",
    requiresPartner: false,
    isNSFW: true,
  },
  {
    id: "spread-legs",
    name: "Spread Legs",
    category: "intimate",
    description: "lying back, legs spread wide open, exposed, direct front view",
    skeletonFile: "spreadlegs.png",
    requiresPartner: false,
    isNSFW: true,
  },
  {
    id: "cowgirl",
    name: "Cowgirl",
    category: "sex",
    description: "cowgirl riding position, straddling, facing camera, bouncing",
    skeletonFile: "cowgirl.png",
    requiresPartner: true,
    isNSFW: true,
  },
  {
    id: "missionary",
    name: "Missionary",
    category: "sex",
    description: "missionary position, lying on back, legs up and spread, penetration",
    skeletonFile: "missionary.png",
    requiresPartner: true,
    isNSFW: true,
  },
  {
    id: "doggy-style",
    name: "Doggy Style",
    category: "sex",
    description: "doggy style, on all fours, rear view, arched back, penetration from behind",
    skeletonFile: "doggystyle.png",
    requiresPartner: true,
    isNSFW: true,
  },
  {
    id: "blowjob",
    name: "Blowjob",
    category: "oral",
    description: "kneeling, oral sex, mouth on penis, looking up at camera, POV angle",
    skeletonFile: "blowjob.png",
    requiresPartner: true,
    isNSFW: true,
  },
  {
    id: "reverse-cowgirl",
    name: "Reverse Cowgirl",
    category: "sex",
    description: "reverse cowgirl, straddling facing away, riding, rear view of body",
    skeletonFile: "reversecowgirl.png",
    requiresPartner: true,
    isNSFW: true,
  },
  {
    id: "prone",
    name: "Prone",
    category: "intimate",
    description: "lying face down on bed, prone position, back and butt visible",
    skeletonFile: "prone.png",
    requiresPartner: false,
    isNSFW: true,
  },
  {
    id: "standing-doggy",
    name: "Standing Doggy",
    category: "sex",
    description: "standing bent forward, hands on wall, penetration from behind, standing",
    skeletonFile: "standingdoggy.png",
    requiresPartner: true,
    isNSFW: true,
  },
  {
    id: "mating-press",
    name: "Mating Press",
    category: "sex",
    description: "mating press, lying on back, legs pushed up to chest, deep penetration",
    skeletonFile: "matingpress.png",
    requiresPartner: true,
    isNSFW: true,
  },
  {
    id: "pov-selfie",
    name: "POV Selfie",
    category: "solo",
    description: "POV angle from above, close face looking up, intimate distance",
    skeletonFile: "selfiepov.png",
    requiresPartner: false,
    isNSFW: false,
  },
  {
    id: "showering",
    name: "Showering",
    category: "solo",
    description: "standing in shower, water running over body, wet skin, wet hair",
    skeletonFile: "showering.png",
    requiresPartner: false,
    isNSFW: true,
  },
  {
    id: "fingering",
    name: "Fingering",
    category: "intimate",
    description: "lying back, hand between legs, self-pleasure, pleasured expression",
    skeletonFile: "fingering.png",
    requiresPartner: false,
    isNSFW: true,
  },
  {
    id: "lesbian-kiss",
    name: "Lesbian Kiss",
    category: "group",
    description: "two women kissing passionately, embracing, bodies pressed together",
    skeletonFile: "lesbiankissing.png",
    requiresPartner: true,
    isNSFW: true,
  },
  {
    id: "cum-on-body",
    name: "Cum on Body",
    category: "cum",
    description: "lying on back, satisfied expression, cum on body, messy, afterglow",
    skeletonFile: "cumonbody.png",
    requiresPartner: true,
    isNSFW: true,
  },
];

export function getPose(id: string): Pose | undefined {
  return poses.find((p) => p.id === id);
}

export function getPosesByCategory(category: Pose["category"]): Pose[] {
  return poses.filter((p) => p.category === category);
}

export const poseCategories: Pose["category"][] = [
  "solo",
  "intimate",
  "oral",
  "sex",
  "group",
  "bondage",
  "cum",
];
