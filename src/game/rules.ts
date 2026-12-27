// The numbers of the game: how long a round is, how hard it pulls, what things score, and the ranks.

/** Seconds a rider has to last. */
export const ROUND = 30;
/** Seconds the closing gag plays before the end screen. */
export const FALL_SCENE = 1.7;
export const WIN_SCENE = 1.9;

/** How far the rug can slide either side of the middle of the ballroom. */
export const LANE = 3.7;
/** Half the rug's width, for candles lying in the way. */
export const RUG_HALF = 1.0;
/** Where Nana runs, ahead of the rider. */
export const NANA_AHEAD = 3.85;

export const SPEED_START = 8;
export const SPEED_END = 13.5;

// Balance. A tilt of 1 in any direction is a fall.
export const TOPPLE = 2.3;
export const CONTROL = 5.4;
export const CATCH = 1.5; // leaning against a tilt is this much stronger than leaning into one
export const DAMP = 2.1;

export const HOP = 5.4;
export const GRAVITY = 16;

export const MOON_POINTS = 50;
export const GOLD_POINTS = 150;
export const MAX_COMBO = 5;
export const PULL_POINTS = 40;
export const DODGE_POINTS = 120;
export const CANDLE_POINTS = 75;
export const SECOND_POINTS = 10;

/** When Nana heaves (seconds into the round), and how hard. */
export const PULLS: ReadonlyArray<{ at: number; power: number }> = [
  { at: 2.7, power: 1.0 }, { at: 5.6, power: 1.15 }, { at: 8.3, power: 1.3 }, { at: 10.8, power: 1.45 },
  { at: 13.1, power: 1.6 }, { at: 15.3, power: 1.75 }, { at: 17.4, power: 1.9 }, { at: 19.4, power: 2.0 },
  { at: 21.3, power: 2.15 }, { at: 23.1, power: 2.3 }, { at: 24.8, power: 2.4 }, { at: 26.4, power: 2.5 }, { at: 28.0, power: 2.7 },
];

/** When a candle topples across the floor, in seconds into the round (the moment the rug gets there). */
export const TOPPLES: readonly number[] = [7.1, 12.0, 16.4, 20.4, 24.0, 27.3];

const RANKS: ReadonlyArray<{ from: number; title: string }> = [
  { from: 0, title: 'Carpet Burn' },
  { from: 350, title: 'Human Doormat' },
  { from: 900, title: 'Lint Wrangler' },
  { from: 1800, title: 'Shag Cowboy' },
  { from: 3000, title: 'Persian Outlaw' },
  { from: 4500, title: 'Rug Whisperer' },
];

/** The silly rank a score earns. */
export function rankFor(score: number): string {
  let title = RANKS[0].title;
  for (const rank of RANKS) if (score >= rank.from) title = rank.title;
  return title;
}

/** Points to the next rank up, or null at the last one. */
export function nextRank(score: number): { title: string; from: number } | null {
  for (const rank of RANKS) if (score < rank.from) return rank;
  return null;
}
