export interface GuitarItem {
  id: string;
  imageSrc: string;
  brand: string;
  model: string;
  decade: string;
  woodHint: string;
  hardwareHint: string;
  weight: string;
}

export interface GuessInput {
  brand: string;
  model: string;
  decade: string;
}

export interface FieldFeedback {
  brand: boolean;
  model: boolean;
  decade: boolean;
}

export interface GuessRecord extends GuessInput {
  feedback: FieldFeedback;
}

export type GamePhase = "playing" | "summary";

export interface RoundResult {
  guitar: GuitarItem;
  guesses: GuessRecord[];
  solved: boolean;
  attemptsUsed: number;
}

export interface GameSummary {
  rounds: RoundResult[];
  totalScore: number;
  maxScore: number;
}

export type PerformanceBadge = "Legend" | "Virtuoso" | "Roadie" | "Beginner";
