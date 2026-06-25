"use client";

import { DECADES } from "@/data/mockGuitars";

interface DecadeSelectorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function DecadeSelector({ value, onChange, disabled = false }: DecadeSelectorProps) {
  return (
    <div>
      <p className="mb-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
        Manufacturing Decade
      </p>
      <div
        className="grid grid-cols-4 gap-1.5 sm:grid-cols-4"
        role="radiogroup"
        aria-label="Manufacturing decade"
      >
        {DECADES.map((decade) => {
          const selected = value === decade;
          return (
            <button
              key={decade}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={disabled}
              onClick={() => onChange(decade)}
              className={`rounded-lg border px-2 py-2 text-xs font-medium transition sm:text-sm ${
                selected
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-border bg-surface-elevated text-zinc-300 hover:border-zinc-500"
              } disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {decade}
            </button>
          );
        })}
      </div>
    </div>
  );
}
