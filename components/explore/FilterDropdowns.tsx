"use client";

import { ChevronDown } from "lucide-react";

interface FilterDropdownsProps {
  gender: string;
  style: string;
  onGenderChange: (value: string) => void;
  onStyleChange: (value: string) => void;
}

function SelectDropdown({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative">
      <label className="sr-only">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-surface text-text-primary text-sm pl-3 pr-8 py-2 rounded-button border border-white/[0.06] hover:border-white/[0.12] focus:border-gold/40 focus:outline-none transition-colors cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted pointer-events-none" />
    </div>
  );
}

export default function FilterDropdowns({
  gender,
  style,
  onGenderChange,
  onStyleChange,
}: FilterDropdownsProps) {
  return (
    <div className="flex items-center gap-3">
      <SelectDropdown
        label="Gender"
        value={gender}
        onChange={onGenderChange}
        options={[
          { value: "all", label: "All Genders" },
          { value: "female", label: "Female" },
          { value: "male", label: "Male" },
        ]}
      />
      <SelectDropdown
        label="Style"
        value={style}
        onChange={onStyleChange}
        options={[
          { value: "any", label: "Any Style" },
          { value: "realistic", label: "Realistic" },
          { value: "anime", label: "Anime" },
        ]}
      />
      <SelectDropdown
        label="Age"
        value="any"
        onChange={() => {}}
        options={[
          { value: "any", label: "Any Age" },
          { value: "18-25", label: "18–25" },
          { value: "25-35", label: "25–35" },
          { value: "35+", label: "35+" },
        ]}
      />
    </div>
  );
}
