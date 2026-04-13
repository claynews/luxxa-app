"use client";

import { Download, Trash2, X } from "lucide-react";

interface SelectFilesBarProps {
  selectedCount: number;
  totalCount: number;
  onSelectAll: () => void;
  onDeleteSelected: () => void;
  onDownloadSelected: () => void;
  onClear: () => void;
}

export default function SelectFilesBar({
  selectedCount,
  totalCount,
  onSelectAll,
  onDeleteSelected,
  onDownloadSelected,
  onClear,
}: SelectFilesBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 md:left-60 z-50 flex items-center justify-between px-4 py-3 bg-surface/95 border-t border-white/[0.06] backdrop-blur-md animate-fade-in">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-text-primary">
          Select Files
        </span>
        <button
          onClick={onSelectAll}
          className="text-xs text-gold hover:text-gold-hover transition-colors"
        >
          Select All ({totalCount})
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-text-muted mr-2">
          {selectedCount} selected
        </span>
        <button
          onClick={onDownloadSelected}
          className="p-2 rounded-button hover:bg-white/[0.06] text-text-muted hover:text-gold transition-colors"
        >
          <Download className="w-4 h-4" />
        </button>
        <button
          onClick={onDeleteSelected}
          className="p-2 rounded-button hover:bg-white/[0.06] text-text-muted hover:text-rose transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <button
          onClick={onClear}
          className="p-2 rounded-button hover:bg-white/[0.06] text-text-muted hover:text-text-primary transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
