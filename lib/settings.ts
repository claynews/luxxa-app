export interface Setting {
  id: string;
  name: string;
  category: string;
  promptFragment: string;
}

export const settings: Setting[] = [
  // Indoor
  { id: "bedroom", name: "Bedroom", category: "Indoor", promptFragment: "luxurious bedroom, silk sheets, warm ambient lighting, bed in background" },
  { id: "bathroom", name: "Bathroom", category: "Indoor", promptFragment: "steamy bathroom, marble tiles, soft lighting" },
  { id: "shower", name: "Shower", category: "Indoor", promptFragment: "glass shower, steam, water droplets, wet skin" },
  { id: "kitchen", name: "Kitchen", category: "Indoor", promptFragment: "modern kitchen, counter top, morning light" },
  { id: "living-room", name: "Living Room", category: "Indoor", promptFragment: "living room couch, soft cushions, dim lighting" },
  { id: "hotel", name: "Hotel Room", category: "Indoor", promptFragment: "luxury hotel room, king bed, city view window" },
  { id: "gym", name: "Gym", category: "Indoor", promptFragment: "home gym, exercise equipment, mirrors" },
  { id: "office", name: "Office", category: "Indoor", promptFragment: "modern office, desk, city view" },
  { id: "pool-indoor", name: "Indoor Pool", category: "Indoor", promptFragment: "indoor pool, blue water, humid atmosphere" },
  { id: "sauna", name: "Sauna", category: "Indoor", promptFragment: "wooden sauna, steam, warm lighting" },

  // Outdoor
  { id: "beach", name: "Beach", category: "Outdoor", promptFragment: "sandy beach, sunset, ocean waves, warm golden light" },
  { id: "rooftop", name: "Rooftop", category: "Outdoor", promptFragment: "rooftop terrace, city skyline at night, string lights" },
  { id: "pool", name: "Pool", category: "Outdoor", promptFragment: "outdoor pool, lounge chairs, palm trees, sunny" },
  { id: "garden", name: "Garden", category: "Outdoor", promptFragment: "lush garden, flowers, natural sunlight, greenery" },
  { id: "balcony", name: "Balcony", category: "Outdoor", promptFragment: "apartment balcony, night city view, mood lighting" },
  { id: "forest", name: "Forest", category: "Outdoor", promptFragment: "forest clearing, dappled sunlight, nature" },
  { id: "yacht", name: "Yacht", category: "Outdoor", promptFragment: "luxury yacht deck, ocean, bright sun" },

  // Studio
  { id: "photo-studio", name: "Photo Studio", category: "Studio", promptFragment: "professional photo studio, white backdrop, studio lighting" },
  { id: "dark-studio", name: "Dark Studio", category: "Studio", promptFragment: "dark studio, dramatic spotlight, black background" },
  { id: "neon", name: "Neon Room", category: "Studio", promptFragment: "neon lights, cyberpunk aesthetic, pink and blue glow" },
];

export function getSetting(id: string): Setting | undefined {
  return settings.find((s) => s.id === id);
}

export const settingCategories = ["Indoor", "Outdoor", "Studio"];
