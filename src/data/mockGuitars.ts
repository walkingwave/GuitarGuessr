import type {
  FieldFeedback,
  GuessInput,
  GuitarItem,
  PerformanceBadge,
} from "@/types/game";

export type { GuitarItem };

export const mockGuitars: GuitarItem[] = [
  {
    id: "gibson-les-paul-goldtop-1952",
    imageSrc:
      "https://images.unsplash.com/photo-1516927122912-6f1ad991dc39?auto=format&fit=crop&w=1200&q=80",
    brand: "Gibson",
    model: "Les Paul Goldtop",
    decade: "1950s",
    woodHint: "Solid mahogany body with a carved maple cap; set mahogany neck with rosewood fingerboard.",
    hardwareHint: "Dual P-90 soapbar pickups, tune-o-matic bridge, and trapeze tailpiece (early models).",
    weight: "8.6 lbs",
  },
  {
    id: "fender-stratocaster-1962",
    imageSrc:
      "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?auto=format&fit=crop&w=1200&q=80",
    brand: "Fender",
    model: "Stratocaster",
    decade: "1960s",
    woodHint: "Alder body with a bolt-on maple neck and slab rosewood fingerboard.",
    hardwareHint: "Three single-coil pickups, synchronized tremolo bridge, and 3-way selector switch.",
    weight: "7.4 lbs",
  },
  {
    id: "ibanez-rg550-1987",
    imageSrc:
      "https://images.unsplash.com/photo-1511379938549-c8f198198b72?auto=format&fit=crop&w=1200&q=80",
    brand: "Ibanez",
    model: "RG550",
    decade: "1980s",
    woodHint: "Basswood body with a maple neck and rosewood fingerboard; deep cutaway Super Strat silhouette.",
    hardwareHint: "HSH pickup layout with Edge tremolo system and 24 jumbo frets for shred-friendly access.",
    weight: "7.9 lbs",
  },
  {
    id: "prs-custom-24-1994",
    imageSrc:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80",
    brand: "PRS",
    model: "Custom 24",
    decade: "1990s",
    woodHint: "Mahogany body with a figured maple top; set mahogany neck and rosewood fingerboard.",
    hardwareHint: "Dual PRS humbuckers with coil-tap, patented tremolo, and iconic bird inlays.",
    weight: "8.2 lbs",
  },
  {
    id: "fender-telecaster-american-pro-ii-2021",
    imageSrc:
      "https://images.unsplash.com/photo-1525201548942-d8732a661661?auto=format&fit=crop&w=1200&q=80",
    brand: "Fender",
    model: "Telecaster American Pro II",
    decade: "2020s",
    woodHint: "Lightweight alder body with a bolt-on maple neck and maple fingerboard.",
    hardwareHint: "Dual V-Mod II pickups (tele bridge + strat neck voicing), string-through bridge, modern C neck profile.",
    weight: "7.1 lbs",
  },
];

export const BRANDS = [
  "Fender",
  "Gibson",
  "Ibanez",
  "PRS",
  "Gretsch",
  "Rickenbacker",
  "Epiphone",
  "Jackson",
  "ESP",
  "Martin",
] as const;

export const MODELS_BY_BRAND: Record<string, string[]> = {
  Fender: [
    "Stratocaster",
    "Telecaster",
    "Telecaster American Pro II",
    "Jazzmaster",
    "Jaguar",
    "Mustang",
  ],
  Gibson: [
    "Les Paul",
    "Les Paul Goldtop",
    "Les Paul Standard",
    "SG",
    "Flying V",
    "ES-335",
  ],
  Ibanez: ["RG550", "RG", "JEM", "S Series", "Artcore"],
  PRS: ["Custom 24", "McCarty", "Silver Sky", "SE Custom"],
  Gretsch: ["White Falcon", "Country Gentleman", "Jet"],
  Rickenbacker: ["330", "360", "620"],
  Epiphone: ["Casino", "Sheraton", "Les Paul"],
  Jackson: ["Soloist", "Rhoads", "Dinky"],
  ESP: ["Horizon", "Eclipse", "M-II"],
  Martin: ["D-28", "000-15M", "OM-28"],
};

export const ALL_MODELS = Object.values(MODELS_BY_BRAND).flat();

export const DECADES = [
  "1950s",
  "1960s",
  "1970s",
  "1980s",
  "1990s",
  "2000s",
  "2010s",
  "2020s",
] as const;

export const TOTAL_ROUNDS = 3;
export const MAX_ATTEMPTS = 4;

export function pickRoundGuitars(guitars: GuitarItem[], count: number): GuitarItem[] {
  const shuffled = [...guitars].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function evaluateGuess(guitar: GuitarItem, guess: GuessInput): FieldFeedback {
  return {
    brand: guess.brand.trim().toLowerCase() === guitar.brand.toLowerCase(),
    model: guess.model.trim().toLowerCase() === guitar.model.toLowerCase(),
    decade: guess.decade === guitar.decade,
  };
}

export function isGuessFullyCorrect(feedback: FieldFeedback): boolean {
  return feedback.brand && feedback.model && feedback.decade;
}

export function calculateRoundScore(attemptsUsed: number, solved: boolean): number {
  if (!solved) return 0;
  const pointsByAttempt = [100, 75, 50, 25];
  return pointsByAttempt[attemptsUsed - 1] ?? 0;
}

export function getPerformanceBadge(accuracy: number): PerformanceBadge {
  if (accuracy >= 0.9) return "Legend";
  if (accuracy >= 0.7) return "Virtuoso";
  if (accuracy >= 0.4) return "Roadie";
  return "Beginner";
}
