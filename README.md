# GuitarGuessr

A FoodGuessr-inspired web game built with Next.js, React, TypeScript, and Tailwind CSS. Identify legendary guitars across three rounds — match the **brand**, **model**, and **manufacturing decade** within four attempts per round.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Game Rules

- **3 rounds**, **4 attempts** each
- Clues unlock progressively: wood (attempt 2), hardware (attempt 3), weight (attempt 4)
- Score: 100 / 75 / 50 / 25 points based on attempt number when solved
- Performance badges: Legend, Virtuoso, Roadie, Beginner

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Self-contained client-side state machine in `GuitarGuessrGame`
