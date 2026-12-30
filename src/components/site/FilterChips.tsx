import React from 'react';

interface FilterChipsProps<T extends string> {
  label: string;
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
}

const FilterChips = <T extends string>({ label, options, value, onChange }: FilterChipsProps<T>) => (
  <div role="group" aria-label={label} className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        aria-pressed={option.value === value}
        onClick={() => onChange(option.value)}
        className={`min-h-11 shrink-0 rounded-full border px-5 font-semibold ${option.value === value ? 'border-navy bg-navy text-white' : 'border-navy/30 bg-ivory hover:border-navy'}`}
      >
        {option.label}
      </button>
    ))}
  </div>
);

export default FilterChips;
