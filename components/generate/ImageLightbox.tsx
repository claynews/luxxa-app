"use client";

import { Download, Trash2, X } from "lucide-react";

interface ImageLightboxProps {
  imageUrl: string;
  onClose: () => void;
  onDelete: () => void;
}

export default function ImageLightbox({
  imageUrl,
  onClose,
  onDelete,
}: ImageLightboxProps) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Image */}
      <div
        className="relative max-w-[90vw] max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt="Generated"
          className="max-w-full max-h-[80vh] object-contain rounded-lg"
        />
      </div>

      {/* Action bar */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-2.5 rounded-full bg-surface/90 border border-white/[0.06] backdrop-blur-md"
        onClick={(e) => e.stopPropagation()}
      >
        <a
          href={imageUrl}
          download="luxxa-generated.png"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full hover:bg-white/[0.06] text-gold transition-colors"
        >
          <Download className="w-5 h-5" />
        </a>
        <button
          onClick={onDelete}
          className="p-2 rounded-full hover:bg-white/[0.06] text-rose transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
