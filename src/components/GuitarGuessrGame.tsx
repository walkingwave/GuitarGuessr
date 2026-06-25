"use client";

import { useCallback, useMemo, useState } from "react";
import { Combobox } from "@/components/Combobox";
import { DecadeSelector } from "@/components/DecadeSelector";
import { GameSummaryDashboard } from "@/components/GameSummaryDashboard";
import { GuessFeedbackRow } from "@/components/GuessFeedbackRow";
import { GuitarHeroPanel } from "@/components/GuitarHeroPanel";
import {
  ALL_MODELS,
  BRANDS,
  MAX_ATTEMPTS,
  MODELS_BY_BRAND,
  TOTAL_ROUNDS,
  calculateRoundScore,
  evaluateGuess,
  isGuessFullyCorrect,
  mockGuitars,
  pickRoundGuitars,
} from "@/data/mockGuitars";
import type {
  GamePhase,
  GameSummary,
  GuessInput,
  GuessRecord,
  RoundResult,
} from "@/types/game";

const EMPTY_GUESS: GuessInput = {
  brand: "",
  model: "",
  decade: "",
};

function createInitialState() {
  const roundGuitars = pickRoundGuitars(mockGuitars, TOTAL_ROUNDS);
  return {
    phase: "playing" as GamePhase,
    roundGuitars,
    currentRoundIndex: 0,
    attemptNumber: 1,
    currentGuesses: [] as GuessRecord[],
    completedRounds: [] as RoundResult[],
    draftGuess: { ...EMPTY_GUESS },
  };
}

export function GuitarGuessrGame() {
  const [gameState, setGameState] = useState(createInitialState);

  const currentGuitar = gameState.roundGuitars[gameState.currentRoundIndex];
  const modelOptions = useMemo(() => {
    if (gameState.draftGuess.brand && MODELS_BY_BRAND[gameState.draftGuess.brand]) {
      return MODELS_BY_BRAND[gameState.draftGuess.brand];
    }
    return ALL_MODELS;
  }, [gameState.draftGuess.brand]);

  const roundComplete =
    gameState.currentGuesses.some((guess) => isGuessFullyCorrect(guess.feedback)) ||
    gameState.attemptNumber > MAX_ATTEMPTS;

  const canSubmit =
    gameState.draftGuess.brand.trim() !== "" &&
    gameState.draftGuess.model.trim() !== "" &&
    gameState.draftGuess.decade !== "" &&
    !roundComplete;

  const summary: GameSummary | null = useMemo(() => {
    if (gameState.phase !== "summary") return null;

    const totalScore = gameState.completedRounds.reduce(
      (sum, round) => sum + calculateRoundScore(round.attemptsUsed, round.solved),
      0,
    );

    return {
      rounds: gameState.completedRounds,
      totalScore,
      maxScore: TOTAL_ROUNDS * 100,
    };
  }, [gameState.phase, gameState.completedRounds]);

  const advanceRound = useCallback((finalGuesses: GuessRecord[]) => {
    setGameState((prev) => {
      const guitar = prev.roundGuitars[prev.currentRoundIndex];
      const solved = finalGuesses.some((guess) => isGuessFullyCorrect(guess.feedback));
      const attemptsUsed = solved
        ? finalGuesses.findIndex((guess) => isGuessFullyCorrect(guess.feedback)) + 1
        : MAX_ATTEMPTS;

      const roundResult: RoundResult = {
        guitar,
        guesses: finalGuesses,
        solved,
        attemptsUsed,
      };

      const completedRounds = [...prev.completedRounds, roundResult];
      const isLastRound = prev.currentRoundIndex >= TOTAL_ROUNDS - 1;

      if (isLastRound) {
        return {
          ...prev,
          phase: "summary",
          completedRounds,
          currentGuesses: [],
        };
      }

      return {
        ...prev,
        currentRoundIndex: prev.currentRoundIndex + 1,
        attemptNumber: 1,
        currentGuesses: [],
        draftGuess: { ...EMPTY_GUESS },
        completedRounds,
      };
    });
  }, []);

  function handleSubmitGuess(event: React.FormEvent) {
    event.preventDefault();
    if (!canSubmit || !currentGuitar) return;

    const feedback = evaluateGuess(currentGuitar, gameState.draftGuess);
    const record: GuessRecord = {
      ...gameState.draftGuess,
      feedback,
    };

    const nextGuesses = [...gameState.currentGuesses, record];
    const solved = isGuessFullyCorrect(feedback);
    const outOfAttempts = gameState.attemptNumber >= MAX_ATTEMPTS;

    if (solved || outOfAttempts) {
      advanceRound(nextGuesses);
      return;
    }

    setGameState((prev) => ({
      ...prev,
      currentGuesses: nextGuesses,
      attemptNumber: prev.attemptNumber + 1,
      draftGuess: { ...EMPTY_GUESS },
    }));
  }

  function handlePlayAgain() {
    setGameState(createInitialState());
  }

  if (gameState.phase === "summary" && summary) {
    return <GameSummaryDashboard summary={summary} onPlayAgain={handlePlayAgain} />;
  }

  if (!currentGuitar) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-surface/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Guitar<span className="text-accent">Guessr</span>
            </h1>
            <p className="text-xs text-zinc-500">Identify the axe — brand, model, and decade.</p>
          </div>
          <div className="flex items-center gap-3 text-right">
            <div>
              <p className="text-xs uppercase tracking-wider text-zinc-500">Round</p>
              <p className="text-sm font-semibold text-foreground">
                {gameState.currentRoundIndex + 1} of {TOTAL_ROUNDS}
              </p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="text-xs uppercase tracking-wider text-zinc-500">Attempt</p>
              <p className="text-sm font-semibold text-accent">
                {Math.min(gameState.attemptNumber, MAX_ATTEMPTS)} / {MAX_ATTEMPTS}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <section aria-label="Guitar image and clues">
          <GuitarHeroPanel guitar={currentGuitar} attemptNumber={gameState.attemptNumber} />
        </section>

        <section aria-label="Guess form and history" className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="mb-1 text-lg font-semibold text-foreground">Make your guess</h2>
            <p className="mb-6 text-sm text-zinc-400">
              Match all three categories to advance. Clues unlock as attempts increase.
            </p>

            <form onSubmit={handleSubmitGuess} className="space-y-5">
              <Combobox
                label="Brand"
                value={gameState.draftGuess.brand}
                options={[...BRANDS]}
                onChange={(brand) =>
                  setGameState((prev) => ({
                    ...prev,
                    draftGuess: { ...prev.draftGuess, brand, model: "" },
                  }))
                }
                disabled={roundComplete}
              />

              <Combobox
                label="Model"
                value={gameState.draftGuess.model}
                options={modelOptions}
                onChange={(model) =>
                  setGameState((prev) => ({
                    ...prev,
                    draftGuess: { ...prev.draftGuess, model },
                  }))
                }
                disabled={roundComplete}
              />

              <DecadeSelector
                value={gameState.draftGuess.decade}
                onChange={(decade) =>
                  setGameState((prev) => ({
                    ...prev,
                    draftGuess: { ...prev.draftGuess, decade },
                  }))
                }
                disabled={roundComplete}
              />

              <button
                type="submit"
                disabled={!canSubmit}
                className="w-full rounded-xl bg-accent py-3.5 text-sm font-bold text-black transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40 active:scale-[0.99]"
              >
                Submit Guess
              </button>
            </form>
          </div>

          {gameState.currentGuesses.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Guess History
              </h3>
              {[...gameState.currentGuesses].reverse().map((guess, reverseIndex) => {
                const attemptNumber = gameState.currentGuesses.length - reverseIndex;
                return (
                  <GuessFeedbackRow
                    key={`${attemptNumber}-${guess.brand}-${guess.model}`}
                    brand={guess.brand}
                    model={guess.model}
                    decade={guess.decade}
                    feedback={guess.feedback}
                    attemptNumber={attemptNumber}
                  />
                );
              })}
            </div>
          )}

          <div className="flex gap-2">
            {Array.from({ length: TOTAL_ROUNDS }).map((_, index) => {
              const status =
                index < gameState.currentRoundIndex
                  ? "complete"
                  : index === gameState.currentRoundIndex
                    ? "active"
                    : "upcoming";

              return (
                <div
                  key={index}
                  className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                    status === "complete"
                      ? "bg-success"
                      : status === "active"
                        ? "bg-accent"
                        : "bg-border"
                  }`}
                  aria-label={`Round ${index + 1} ${status}`}
                />
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
