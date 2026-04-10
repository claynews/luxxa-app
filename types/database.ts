export interface Profile {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  coin_balance: number;
  subscription_tier: "free" | "basic" | "pro" | "premium";
  referral_code: string | null;
  referred_by: string | null;
  is_creator: boolean;
  created_at: string;
  updated_at: string;
}

export interface Character {
  id: string;
  creator_id: string;
  name: string;
  tagline: string | null;
  bio: string | null;
  personality: CharacterPersonality | null;
  appearance: CharacterAppearance | null;
  avatar_url: string | null;
  cover_url: string | null;
  tags: string[];
  is_public: boolean;
  is_official: boolean;
  total_chats: number;
  total_generations: number;
  rating: number;
  created_at: string;
}

export interface CharacterPersonality {
  traits: string[];
  speaking_style: string;
  interests: string[];
  backstory: string;
}

export interface CharacterAppearance {
  gender: "female" | "male" | "trans" | "non-binary";
  style: "realistic" | "anime";
  ethnicity: string;
  skin_tone: string;
  hair_style: string;
  hair_color: string;
  eye_color: string;
  body_type: string;
}

export interface GalleryItem {
  id: string;
  character_id: string;
  user_id: string;
  media_type: "image" | "video";
  url: string;
  thumbnail_url: string | null;
  prompt: string | null;
  settings: Record<string, unknown> | null;
  is_public: boolean;
  created_at: string;
}

export interface Preset {
  id: string;
  category: "pose" | "outfit" | "background" | "action";
  name: string;
  thumbnail_url: string;
  prompt_fragment: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface Template {
  id: string;
  creator_id: string;
  title: string;
  description: string | null;
  preview_url: string | null;
  media_type: "image" | "video";
  preset_config: Record<string, unknown> | null;
  times_used: number;
  coin_price: number;
  is_featured: boolean;
  created_at: string;
}
