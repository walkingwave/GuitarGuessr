"use client";

import Image from "next/image";
import type { GuitarItem } from "@/types/game";

interface SpecsCluesDrawerProps {
  guitar: GuitarItem;
  attemptNumber: number;
}

interface ClueItem {
  id: string;
  label: string;
  content: string;
  unlockAttempt: number;
}

export function SpecsCluesDrawer({ guitar, attemptNumber }: SpecsCluesDrawerProps) {
  const clues: ClueItem[] = [
    {
      id: "wood",
      label: "Wood Composition",
      content: guitar.woodHint,
      unlockAttempt: 2,
    },
    {
      id: "hardware",
      label: "Pickups & Hardware",
      content: guitar.hardwareHint,
      unlockAttempt: 3,
    },
    {
      id: "weight",
      label: "Exact Weight",
      content: guitar.weight,
      unlockAttempt: 4,
    },
  ];

  const unlockedCount = clues.filter((clue) => attemptNumber >= clue.unlockAttempt).length;

  return (
    <details
      open={unlockedCount > 0}
      className="group rounded-2xl border border-border bg-surface"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 marker:content-none">
        <div>
          <p className="text-sm font-semibold text-foreground">Specs & Clues</p>
          <p className="text-xs text-zinc-500">
            {unlockedCount === 0
              ? "Clues unlock on later attempts"
              : `${unlockedCount} of ${clues.length} clues revealed`}
          </p>
        </div>
        <span className="rounded-full bg-surface-elevated px-3 py-1 text-xs text-zinc-400 transition group-open:rotate-180">
          ▼
        </span>
      </summary>
      <div className="space-y-3 border-t border-border px-5 pb-5 pt-4">
        {clues.map((clue) => {
          const unlocked = attemptNumber >= clue.unlockAttempt;
          return (
            <div
              key={clue.id}
              className={`rounded-xl border p-4 transition-all duration-500 ${
                unlocked
                  ? "animate-fade-in-up border-accent/30 bg-accent/5"
                  : "border-border/60 bg-surface-elevated/50 opacity-60"
              }`}
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  {clue.label}
                </p>
                <span
                  className={`text-[10px] font-medium uppercase ${
                    unlocked ? "text-accent" : "text-zinc-600"
                  }`}
                >
                  {unlocked ? "Unlocked" : `Attempt ${clue.unlockAttempt}`}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-300">
                {unlocked ? clue.content : "Keep guessing to reveal this clue…"}
              </p>
            </div>
          );
        })}
      </div>
    </details>
  );
}

interface GuitarHeroPanelProps {
  guitar: GuitarItem;
  attemptNumber: number;
}

export function GuitarHeroPanel({ guitar, attemptNumber }: GuitarHeroPanelProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-2xl">
        <Image
          src={guitar.imageSrc}
          alt="Mystery guitar"
          fill
          priority
          className="object-cover transition-transform duration-700 hover:scale-[1.02]"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">
            Mystery Guitar
          </p>
          <p className="text-sm text-zinc-300">Study the silhouette, hardware, and wear patterns.</p>
        </div>
      </div>
      <SpecsCluesDrawer guitar={guitar} attemptNumber={attemptNumber} />
    </div>
  );
}
