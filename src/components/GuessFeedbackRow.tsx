"use client";

import type { FieldFeedback } from "@/types/game";

interface FeedbackChipProps {
  label: string;
  correct: boolean;
}

function FeedbackChip({ label, correct }: FeedbackChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all duration-300 ${
        correct
          ? "bg-success-muted text-success ring-1 ring-success/40"
          : "bg-error-muted text-error ring-1 ring-error/40"
      }`}
    >
      <span aria-hidden="true">{correct ? "✓" : "✕"}</span>
      {label}
    </span>
  );
}

interface GuessFeedbackRowProps {
  brand: string;
  model: string;
  decade: string;
  feedback: FieldFeedback;
  attemptNumber: number;
}

export function GuessFeedbackRow({
  brand,
  model,
  decade,
  feedback,
  attemptNumber,
}: GuessFeedbackRowProps) {
  const allCorrect = feedback.brand && feedback.model && feedback.decade;

  return (
    <div
      className={`animate-fade-in-up rounded-xl border p-4 transition-colors ${
        allCorrect ? "border-success/40 bg-success-muted/30" : "border-border bg-surface-elevated"
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Attempt {attemptNumber}
        </span>
        {allCorrect && (
          <span className="text-xs font-semibold text-success">Perfect match!</span>
        )}
      </div>
      <p className="mb-3 text-sm text-zinc-300">
        {brand} · {model} · {decade}
      </p>
      <div className="flex flex-wrap gap-2">
        <FeedbackChip label="Brand" correct={feedback.brand} />
        <FeedbackChip label="Model" correct={feedback.model} />
        <FeedbackChip label="Decade" correct={feedback.decade} />
      </div>
    </div>
  );
}
