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
export const SPEED_END = 16;

// Balance. A tilt of 1 in any direction is a fall.
export const TOPPLE = 2.0;
export const CONTROL = 5.4;
export const CATCH = 1.5; // leaning against a tilt is this much stronger than leaning into one
export const DAMP = 2.1;

export const HOP = 5.4;
export const GRAVITY = 16;

export const MOON_POINTS = 50;
export const GOLD_POINTS = 150;
export const MAX_COMBO = 5;
/** For each act reached: a pull by all of them is worth five times a pull by Nana. */
export const PULL_POINTS = 40;
export const DODGE_POINTS = 80;
export const CANDLE_POINTS = 75;
export const SECOND_POINTS = 10;

/**
 * The joke, and how it grows: Nana keeps calling for help. Each act starts just after a pull, so the
 * newcomers are on the rope for the next one.
 */
export const ACTS: ReadonlyArray<{ at: number; caption: string }> = [
  { at: 0, caption: 'NANA WANTS HER RUG' },
  { at: 3.7, caption: 'NANA CALLED GRANDPA' },
  { at: 9.0, caption: 'NANA CALLED BINGO NIGHT' },
  { at: 15.9, caption: 'NANA RENTED A BULL' },
  { at: 21.8, caption: 'GREAT GRANDMA!' },
];

/** When they heave (seconds into the round), and how hard. */
export const PULLS: ReadonlyArray<{ at: number; power: number }> = [
  { at: 2.7, power: 0.9 }, { at: 5.6, power: 1.0 }, { at: 8.3, power: 1.15 }, { at: 10.8, power: 1.3 },
  { at: 13.1, power: 1.45 }, { at: 15.3, power: 1.5 }, { at: 17.4, power: 1.6 }, { at: 19.4, power: 1.7 },
  { at: 21.3, power: 1.8 }, { at: 23.3, power: 2.0 }, { at: 25.0, power: 2.1 }, { at: 26.6, power: 2.2 }, { at: 28.2, power: 2.4 },
];

/** When a candle topples across the floor, in seconds into the round (the moment the rug gets there). A pair falls from both sides. */
export const TOPPLES: ReadonlyArray<{ at: number; pair: boolean }> = [
  { at: 7.1, pair: false }, { at: 12.0, pair: false }, { at: 16.4, pair: false }, { at: 20.3, pair: true },
  { at: 23.9, pair: true }, { at: 26.3, pair: false }, { at: 28.7, pair: true },
];

const RANKS: ReadonlyArray<{ from: number; title: string }> = [
  { from: 0, title: 'Carpet Burn' },
  { from: 350, title: 'Human Doormat' },
  { from: 900, title: 'Lint Wrangler' },
  { from: 1700, title: 'Shag Cowboy' },
  { from: 2800, title: 'Persian Outlaw' },
  { from: 4000, title: 'Sultan of Static' },
  { from: 5500, title: 'Rug Whisperer' },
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
