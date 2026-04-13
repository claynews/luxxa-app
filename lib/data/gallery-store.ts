export interface GalleryImage {
  id: string;
  imageUrl: string;
  timestamp: number;
  characterName: string;
  poseName: string;
  outfitName: string;
  backgroundName: string;
}

const STORAGE_KEY = "luxxa-gallery";
const MAX_IMAGES = 20;

export function loadGallery(): GalleryImage[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as GalleryImage[];
  } catch {
    return [];
  }
}

export function saveGallery(images: GalleryImage[]): void {
  if (typeof window === "undefined") return;
  try {
    const trimmed = images.slice(0, MAX_IMAGES);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // localStorage full — try clearing old data
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(images.slice(0, 5))
      );
    } catch {
      // Give up silently
    }
  }
}

export function addToGallery(
  images: GalleryImage[],
  newImage: GalleryImage
): GalleryImage[] {
  const updated = [newImage, ...images].slice(0, MAX_IMAGES);
  saveGallery(updated);
  return updated;
}

export function removeFromGallery(
  images: GalleryImage[],
  ids: string[]
): GalleryImage[] {
  const idSet = new Set(ids);
  const updated = images.filter((img) => !idSet.has(img.id));
  saveGallery(updated);
  return updated;
}
