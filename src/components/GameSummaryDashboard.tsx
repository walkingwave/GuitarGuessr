"use client";

import type { GameSummary, PerformanceBadge } from "@/types/game";
import { getPerformanceBadge } from "@/data/mockGuitars";

interface GameSummaryDashboardProps {
  summary: GameSummary;
  onPlayAgain: () => void;
}

const BADGE_STYLES: Record<PerformanceBadge, string> = {
  Legend: "from-amber-400 to-orange-500 text-black",
  Virtuoso: "from-emerald-400 to-teal-500 text-black",
  Roadie: "from-sky-400 to-blue-500 text-black",
  Beginner: "from-zinc-400 to-zinc-500 text-black",
};

const BADGE_COPY: Record<PerformanceBadge, string> = {
  Legend: "Absolute tone chaser — you know your axes.",
  Virtuoso: "Strong ear for iconic builds and eras.",
  Roadie: "Solid instincts — a few more gigs and you're golden.",
  Beginner: "Every shredder starts somewhere. Run it back!",
};

export function GameSummaryDashboard({ summary, onPlayAgain }: GameSummaryDashboardProps) {
  const accuracy = summary.maxScore > 0 ? summary.totalScore / summary.maxScore : 0;
  const badge = getPerformanceBadge(accuracy);

  return (
    <div className="mx-auto max-w-4xl animate-fade-in-up px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Session Complete
        </p>
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Final Score: {summary.totalScore}
          <span className="text-zinc-500"> / {summary.maxScore}</span>
        </h1>
        <div
          className={`mx-auto inline-flex rounded-full bg-gradient-to-r px-6 py-2 text-sm font-bold shadow-lg ${BADGE_STYLES[badge]}`}
        >
          {badge}
        </div>
        <p className="mx-auto mt-4 max-w-md text-sm text-zinc-400">{BADGE_COPY[badge]}</p>
      </header>

      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {summary.rounds.map((round, index) => {
          const roundScore =
            round.solved
              ? [100, 75, 50, 25][round.attemptsUsed - 1] ?? 0
              : 0;

          return (
            <article
              key={round.guitar.id}
              className="rounded-2xl border border-border bg-surface p-5 transition hover:border-accent/30"
            >
              <p className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Round {index + 1}
              </p>
              <h2 className="mb-1 text-lg font-semibold text-foreground">
                {round.guitar.brand} {round.guitar.model}
              </h2>
              <p className="mb-4 text-sm text-zinc-400">{round.guitar.decade}</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span
                  className={`rounded-full px-3 py-1 font-medium ${
                    round.solved
                      ? "bg-success-muted text-success"
                      : "bg-error-muted text-error"
                  }`}
                >
                  {round.solved ? "Solved" : "Missed"}
                </span>
                <span className="rounded-full bg-surface-elevated px-3 py-1 text-zinc-400">
                  {round.attemptsUsed} attempt{round.attemptsUsed === 1 ? "" : "s"}
                </span>
                <span className="rounded-full bg-accent/10 px-3 py-1 font-semibold text-accent">
                  +{roundScore} pts
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="text-center">
        <button
          type="button"
          onClick={onPlayAgain}
          className="rounded-xl bg-accent px-8 py-3.5 text-sm font-bold text-black transition hover:bg-amber-400 active:scale-[0.98]"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
